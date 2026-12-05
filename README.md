# Cars Dealership

**Repository:** xrwvm-fullstack_developer_capstone

**Project:** Cars Dealership — IBM Full Stack Developer Capstone

Browse dealerships across the United States, filter by state, read reviews, and post feedback after signing in. React runs on Django, Django stores accounts and cars in SQLite, Node/Express works with MongoDB, and a Flask service uses VADER to score reviews.

## Run with Docker

```sh
docker compose up --build --wait
docker compose exec web python manage.py createsuperuser
```

Open http://127.0.0.1:8000/ or http://127.0.0.1:8000/admin/. Docker Compose starts MongoDB and loads the IBM dealer and review fixtures without overwriting existing records.

## Run without Docker

From the repository root, create a Python 3.11+ virtual environment and install `server/requirements.txt` and `server/djangoapp/microservices/requirements.txt`. Run `npm ci` in `server/database` and `server/frontend`, then run `npm run build` from `server/frontend`. Start `npm start` in `server/database` (port 3030) and `python server/djangoapp/microservices/app.py` from the repository root (port 5050). In `server`, run `python manage.py migrate`, `python manage.py seed_cars`, `python manage.py collectstatic --noinput`, and `python manage.py runserver`.

Set `MONGO_URL` on the Node service to use MongoDB. The local demonstration can also store new reviews in an ignored JSON file. Django reads `BACKEND_URL` and `SENTIMENT_URL` to locate the services. Set `DJANGO_SECRET_KEY`, `DJANGO_ALLOWED_HOSTS` and `DJANGO_TRUSTED_ORIGINS` for a hosted instance.

The About and Contact photo assets were generated for this project. Team profiles and contact details are fictional.

## Bukti pengumpulan

- README.md: <https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/README.md>
- Dokumen jawaban: <https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/JAWABAN.md>
- Demo HTTPS sementara: <https://feeling-sri-eligible-joke.trycloudflare.com/>
