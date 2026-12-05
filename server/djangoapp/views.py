import json
from datetime import date
from urllib.parse import quote

import requests
from django.conf import settings
from django.contrib.auth import authenticate, get_user_model, login, logout
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.db import IntegrityError
from django.http import FileResponse, Http404, JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_GET, require_POST

from .models import CarMake, CarModel
from .restapis import BACKEND_URL, SENTIMENT_URL, service_request


def error(message, status):
    return JsonResponse({"error": message}, status=status)


def body_data(request):
    try:
        body = json.loads(request.body)
    except (ValueError, UnicodeDecodeError):
        body = None
    return body if isinstance(body, dict) else {}


def read_service(base, path, key=None, params=None):
    try:
        data = service_request(base, path, params=params)
    except requests.HTTPError as exc:
        if exc.response.status_code == 404:
            return error("Dealer not found.", 404)
        return error("The requested service is unavailable.", 502)
    except (requests.RequestException, ValueError):
        return error("The requested service is unavailable.", 502)
    return JsonResponse({key: data} if key else data)


@require_GET
@ensure_csrf_cookie
def session_user(request):
    return JsonResponse({"userName": request.user.username if request.user.is_authenticated else None})


@require_POST
def login_user(request):
    data = body_data(request)
    username, password = data.get("userName"), data.get("password")
    if not isinstance(username, str) or not isinstance(password, str):
        return error("Username and password are required.", 400)
    user = authenticate(request, username=username, password=password)
    if user is None:
        return error("Invalid username or password.", 401)
    login(request, user)
    return JsonResponse({"userName": user.username, "status": "Authenticated"})


@require_POST
def logout_user(request):
    username = request.user.username if request.user.is_authenticated else None
    logout(request)
    return JsonResponse({"userName": username, "status": "Logged out"})


@require_POST
def registration(request):
    data = body_data(request)
    names = ("userName", "firstName", "lastName", "email", "password")
    if any(not isinstance(data.get(name), str) or not data[name].strip() for name in names):
        return error("All five fields are required.", 400)
    User = get_user_model()
    user = User(
        username=data["userName"].strip(), first_name=data["firstName"].strip(),
        last_name=data["lastName"].strip(), email=data["email"].strip(),
    )
    try:
        validate_email(user.email)
        user.full_clean(exclude=["password"])
        validate_password(data["password"], user)
    except ValidationError as exc:
        return error(" ".join(exc.messages), 400)
    user.set_password(data["password"])
    try:
        user.save()
    except IntegrityError:
        return error("That username is already registered.", 409)
    return JsonResponse({"userName": user.username, "status": "Registered"}, status=201)


@require_GET
def get_dealerships(request, state=None):
    state = state or request.GET.get("state")
    endpoint = f"fetchDealers/{quote(state, safe='')}" if state else "fetchDealers"
    return read_service(BACKEND_URL, endpoint, "dealers")


@require_GET
def get_dealer_details(request, dealer_id):
    return read_service(BACKEND_URL, f"fetchDealer/{dealer_id}", "dealer")


@require_GET
def get_dealer_reviews(request, dealer_id):
    return read_service(BACKEND_URL, f"fetchReviews/dealer/{dealer_id}", "reviews")


@require_GET
def get_cars(request):
    makes = CarMake.objects.order_by("name").prefetch_related("models")
    return JsonResponse({"carMakes": [
        {"id": make.pk, "name": make.name, "models": [
            {"id": model.pk, "name": model.name, "year": model.year, "bodyType": model.body_type}
            for model in sorted(make.models.all(), key=lambda model: (model.name, model.year))
        ]}
        for make in makes
    ]})


@require_GET
def analyze_review(request):
    text = request.GET.get("text", "").strip()
    if not 0 < len(text) <= 2000:
        return error("Provide review text between 1 and 2000 characters.", 400)
    return read_service(SENTIMENT_URL, "analyze", params={"text": text})


@require_POST
def add_review(request):
    if not request.user.is_authenticated:
        return error("Sign in to post a review.", 401)
    data = body_data(request)
    review = data.get("review")
    dealer = data.get("dealership")
    model_id = data.get("car")
    purchase = data.get("purchase")
    if (type(dealer) is not int or type(purchase) is not bool or
            not isinstance(review, str) or not 0 < len(review.strip()) <= 2000):
        return error("Choose a dealer and write a review of up to 2000 characters.", 400)
    if purchase and (
        type(model_id) is not int or not isinstance(data.get("purchase_date"), str)
    ):
        return error("Select a valid car and purchase date.", 400)
    model = CarModel.objects.select_related("make").filter(pk=model_id).first() if purchase else None
    if purchase:
        try:
            purchased_on = date.fromisoformat(data["purchase_date"])
        except ValueError:
            return error("Select a valid purchase date.", 400)
        if model is None or purchased_on > date.today():
            return error("Select a valid car and purchase date.", 400)
    try:
        service_request(BACKEND_URL, f"fetchDealer/{dealer}")
        sentiment = service_request(SENTIMENT_URL, "analyze", params={"text": review})["sentiment"]
        saved = service_request(BACKEND_URL, "insert_review", data={
            "dealership": dealer, "name": request.user.get_full_name() or request.user.username,
            "review": review, "purchase": purchase, "sentiment": sentiment,
            "purchase_date": purchased_on.isoformat() if purchase else "",
            "car_make": model.make.name if model else "", "car_model": model.name if model else "",
            "car_year": model.year if model else None,
        })
    except requests.HTTPError as exc:
        if exc.response.status_code == 404:
            return error("Dealer not found.", 404)
        return error("Review services are temporarily unavailable.", 502)
    except (requests.RequestException, ValueError, KeyError):
        return error("Review services are temporarily unavailable.", 502)
    return JsonResponse({"review": saved}, status=201)


@require_GET
@ensure_csrf_cookie
def frontend(request, **_kwargs):
    index = settings.BASE_DIR / "frontend/dist/index.html"
    if not index.exists():
        raise Http404("Build the React frontend before starting Django.")
    return FileResponse(index.open("rb"), content_type="text/html; charset=utf-8")


@require_GET
def static_page(request, filename):
    page = settings.BASE_DIR / "frontend/static" / filename
    return FileResponse(page.open("rb"), content_type="text/html; charset=utf-8")
