"""HTTP client for the dealership and sentiment services."""

import os

import requests

BACKEND_URL = os.environ.get("BACKEND_URL", "http://127.0.0.1:3030")
SENTIMENT_URL = os.environ.get("SENTIMENT_URL", "http://127.0.0.1:5050")


def service_request(base, endpoint, *, data=None, params=None):
    url = f"{base.rstrip('/')}/{endpoint}"
    if data is None:
        response = requests.get(url, params=params, timeout=8)
    else:
        response = requests.post(url, json=data, timeout=8)
    response.raise_for_status()
    return response.json()
