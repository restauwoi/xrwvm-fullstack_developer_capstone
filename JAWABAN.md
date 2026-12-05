# Jawaban Capstone ? Cars Dealership

Nomor di bawah mengikuti 27 pertanyaan di formulir. Tugas 14 dan 15 dinilai dalam Pertanyaan 14. Salin URL atau isi blok teks secara langsung. Untuk pertanyaan unggahan, pilih file PNG yang tercantum.

Demo HTTPS berjalan melalui Cloudflare Quick Tunnel menuju aplikasi Django yang berjalan di komputer ini. URL aktif selama proses tunnel dan server berjalan. Proyek ini menggunakan Docker dan MongoDB pada GitHub Actions. Demo publik menggunakan penyimpanan JSON lokal untuk layanan dealer. Deployment IBM Cloud Code Engine dan Kubernetes belum dijalankan.

Workflow yang berhasil dapat dibuka di <https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/actions/runs/47514765903>.

## Pertanyaan 1. README.md

<https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/README.md>

## Pertanyaan 2. Server Django

Berkas [django_server.txt](evidence/django_server.txt). Salin isi blok berikut.

```text
$ python manage.py runserver 127.0.0.1:8122 --noreload
Performing system checks...

System check identified no issues (0 silenced).
December 05, 2026 - 18:24:57
Django version 5.2.20, using settings 'djangoproj.settings'
Starting development server at http://127.0.0.1:8122/
Quit the server with CTRL-BREAK.

WARNING: This is a development server. Do not use it in a production setting. Use a production WSGI or ASGI server instead.
For more information on production servers see: https://docs.djangoproject.com/en/5.2/howto/deployment/
```

## Pertanyaan 3. About Us

<https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/server/frontend/static/About.html>

## Pertanyaan 4. Contact Us

<https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/server/frontend/static/Contact.html>

## Pertanyaan 5. Login pengguna

Berkas [loginuser.txt](evidence/loginuser.txt). Salin isi blok berikut.

```text
# This is a local-only demonstration account.
$ curl -sS -c dealers.cookies http://127.0.0.1:8122/djangoapp/session
{"userName": null}
$ CSRF_TOKEN=$(awk '$6=="csrftoken" { print $7 }' dealers.cookies)
$ curl -sS -b dealers.cookies -c dealers.cookies -H "X-CSRFToken: ${CSRF_TOKEN}" -H 'Content-Type: application/json' --data '{"userName":"demo-driver","password":"Demo-only-driver-6417"}' http://127.0.0.1:8122/djangoapp/login -w '\nHTTP %{http_code}\n'
{"userName": "demo-driver", "status": "Authenticated"}
HTTP 200
```

## Pertanyaan 6. Logout pengguna

Berkas [logoutuser.txt](evidence/logoutuser.txt). Salin isi blok berikut.

```text
$ CSRF_TOKEN=$(awk '$6=="csrftoken" { print $7 }' dealers.cookies)
$ curl -sS -b dealers.cookies -c dealers.cookies -H "X-CSRFToken: ${CSRF_TOKEN}" -H 'Content-Type: application/json' --data '{}' http://127.0.0.1:8122/djangoapp/logout -w '\nHTTP %{http_code}\n'
{"userName": "demo-driver", "status": "Logged out"}
HTTP 200

$ curl -sS -b dealers.cookies http://127.0.0.1:8122/djangoapp/session -w '\nHTTP %{http_code}\n'
{"userName": null}
HTTP 200
```

## Pertanyaan 7. Form Sign-up React

<https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/server/frontend/src/components/Register/Register.jsx>

## Pertanyaan 8. Ulasan dealer

Berkas [getdealerreviews.txt](evidence/getdealerreviews.txt). Salin isi blok berikut.

```text
$ curl -sS --write-out '\nHTTP %{http_code}\n' http://127.0.0.1:8122/djangoapp/get_dealer_reviews/15
{"reviews": [{"id": 1, "name": "Berkly Shepley", "dealership": 15, "review": "Total grid-enabled service-desk", "purchase": true, "purchase_date": "07/11/2020", "car_make": "Audi", "car_model": "A6", "car_year": 2010}, {"id": 37, "name": "Albrecht Collen", "dealership": 15, "review": "Pre-emptive heuristic solution", "purchase": true, "purchase_date": "10/10/2020", "car_make": "Lexus", "car_model": "IS F", "car_year": 2009}, {"id": 38, "name": "Prudi Minchi", "dealership": 15, "review": "Mandatory homogeneous groupware", "purchase": true, "purchase_date": "01/06/2021", "car_make": "Saturn", "car_model": "L-Series", "car_year": 2001}]}
HTTP 200
```

## Pertanyaan 9. Semua dealer

Berkas [getalldealers.txt](evidence/getalldealers.txt). Salin isi blok berikut.

```text
$ curl -sS --write-out '\nHTTP %{http_code}\n' http://127.0.0.1:8122/djangoapp/get_dealers
{"dealers": [{"id": 1, "city": "El Paso", "state": "Texas", "st": "TX", "address": "3 Nova Court", "zip": "88563", "lat": 31.6948, "long": -106.3, "short_name": "Holdlamis", "full_name": "Holdlamis Car Dealership"}, {"id": 2, "city": "Minneapolis", "state": "Minnesota", "st": "MN", "address": "6337 Butternut Crossing", "zip": "55402", "lat": 44.9762, "long": -93.2759, "short_name": "Temp", "full_name": "Temp Car Dealership"}, {"id": 3, "city": "Birmingham", "state": "Alabama", "st": "AL", "address": "9477 Twin Pines Center", "zip": "35285", "lat": 33.5446, "long": -86.9292, "short_name": "Sub-Ex", "full_name": "Sub-Ex Car Dealership"}, {"id": 4, "city": "Dallas", "state": "Texas", "st": "TX", "address": "85800 Hazelcrest Circle", "zip": "75241", "lat": 32.6722, "long": -96.7774, "short_name": "Solarbreeze", "full_name": "Solarbreeze Car Dealership"}, {"id": 5, "city": "Baltimore", "state": "Maryland", "st": "MD", "address": "93 Golf Course Pass", "zip": "21203", "lat": 39.2847, "long": -76.6205, "short_name": "Regrant", "full_name": "Regrant Car Dealership"}, {"id": 6, "city": "Wilkes Barre", "state": "Pennsylvania", "st": "PA", "address": "2 Burrows Hill", "zip": "18763", "lat": 41.2722, "long": -75.8801, "short_name": "Stronghold", "full_name": "Stronghold Car Dealership"}, {"id": 7, "city": "Pueblo", "state": "Colorado", "st": "CO", "address": "9 Cambridge Park", "zip": "81010", "lat": 38.1286, "long": -104.5523, "short_name": "Job", "full_name": "Job Car Dealership"}, {"id": 8, "city": "Topeka", "state": "Kansas", "st": "KS", "address": "288 Larry Place", "zip": "66642", "lat": 39.0429, "long": -95.7697, "short_name": "Bytecard", "full_name": "Bytecard Car Dealership"}, {"id": 9, "city": "Dallas", "state": "Texas", "st": "TX", "address": "253 Hanson Junction", "zip": "75216", "lat": 32.7086, "long": -96.7955, "short_name": "Job", "full_name": "Job Car Dealership"}, {"id": 10, "city": "Washington", "state": "District of Columbia", "st": "DC", "address": "108 Memorial Pass", "zip": "20005", "lat": 38.9067, "long": -77.0312, "short_name": "Alphazap", "full_name": "Alphazap Car Dealership"}, {"id": 11, "city": "Carol Stream", "state": "Illinois", "st": "IL", "address": "8108 Dryden Court", "zip": "60351", "lat": 41.9166, "long": -88.1208, "short_name": "Rank", "full_name": "Rank Car Dealership"}, {"id": 12, "city": "Silver Spring", "state": "Maryland", "st": "MD", "address": "168 Pawling Lane", "zip": "20918", "lat": 39.144, "long": -77.2076, "short_name": "Tin", "full_name": "Tin Car Dealership"}, {"id": 13, "city": "Baltimore", "state": "Maryland", "st": "MD", "address": "452 Fair Oaks Drive", "zip": "21275", "lat": 39.2847, "long": -76.6205, "short_name": "Y-Solowarm", "full_name": "Y-Solowarm Car Dealership"}, {"id": 14, "city": "San Francisco", "state": "California", "st": "CA", "address": "2109 Scott Parkway", "zip": "94147", "lat": 37.7848, "long": -122.7278, "short_name": "It", "full_name": "It Car Dealership"}, {"id": 15, "city": "San Antonio", "state": "Texas", "st": "TX", "address": "5057 Pankratz Hill", "zip": "78225", "lat": 29.3875, "long": -98.5245, "short_name": "Tempsoft", "full_name": "Tempsoft Car Dealership"}, {"id": 16, "city": "El Paso", "state": "Texas", "st": "TX", "address": "0 Rieder Trail", "zip": "79994", "lat": 31.6948, "long": -106.3, "short_name": "Treeflex", "full_name": "Treeflex Car Dealership"}, {"id": 17, "city": "San Jose", "state": "California", "st": "CA", "address": "7670 American Ash Drive", "zip": "95138", "lat": 37.2602, "long": -121.7709, "short_name": "Home Ing", "full_name": "Home Ing Car Dealership"}, {"id": 18, "city": "Whittier", "state": "California", "st": "CA", "address": "4 Pearson Avenue", "zip": "90605", "lat": 33.9413, "long": -118.0356, "short_name": "Bitchip", "full_name": "Bitchip Car Dealership"}, {"id": 19, "city": "Hialeah", "state": "Florida", "st": "FL", "address": "93 Monument Circle", "zip": "33013", "lat": 25.8594, "long": -80.2725, "short_name": "Otcom", "full_name": "Otcom Car Dealership"}, {"id": 20, "city": "Detroit", "state": "Michigan", "st": "MI", "address": "4580 Waubesa Lane", "zip": "48224", "lat": 42.4098, "long": -82.9441, "short_name": "Subin", "full_name": "Subin Car Dealership"}, {"id": 21, "city": "San Francisco", "state": "California", "st": "CA", "address": "046 Mockingbird Junction", "zip": "94154", "lat": 37.7848, "long": -122.7278, "short_name": "Andalax", "full_name": "Andalax Car Dealership"}, {"id": 22, "city": "Fort Lauderdale", "state": "Florida", "st": "FL", "address": "45737 Butternut Lane", "zip": "33330", "lat": 26.0663, "long": -80.3339, "short_name": "Y-Solowarm", "full_name": "Y-Solowarm Car Dealership"}, {"id": 23, "city": "Des Moines", "state": "Iowa", "st": "IA", "address": "21425 Bartelt Pass", "zip": "50936", "lat": 41.6727, "long": -93.5722, "short_name": "Bitchip", "full_name": "Bitchip Car Dealership"}, {"id": 24, "city": "Utica", "state": "New York", "st": "NY", "address": "408 Delaware Circle", "zip": "13505", "lat": 43.0872, "long": -75.2603, "short_name": "Aerified", "full_name": "Aerified Car Dealership"}, {"id": 25, "city": "Washington", "state": "District of Columbia", "st": "DC", "address": "6505 Melrose Junction", "zip": "20580", "lat": 38.8933, "long": -77.0146, "short_name": "Opela", "full_name": "Opela Car Dealership"}, {"id": 26, "city": "Pittsburgh", "state": "Pennsylvania", "st": "PA", "address": "306 Jenna Parkway", "zip": "15279", "lat": 40.4344, "long": -80.0248, "short_name": "Flowdesk", "full_name": "Flowdesk Car Dealership"}, {"id": 27, "city": "San Antonio", "state": "Texas", "st": "TX", "address": "95321 Superior Hill", "zip": "78245", "lat": 29.4189, "long": -98.6895, "short_name": "Namfix", "full_name": "Namfix Car Dealership"}, {"id": 28, "city": "Hialeah", "state": "Florida", "st": "FL", "address": "5458 Maple Way", "zip": "33018", "lat": 25.9098, "long": -80.3889, "short_name": "Fixflex", "full_name": "Fixflex Car Dealership"}, {"id": 29, "city": "San Francisco", "state": "California", "st": "CA", "address": "9 Harper Circle", "zip": "94110", "lat": 37.7509, "long": -122.4153, "short_name": "Fix San", "full_name": "Fix San Car Dealership"}, {"id": 30, "city": "Houston", "state": "Texas", "st": "TX", "address": "5423 Spaight Road", "zip": "77218", "lat": 29.834, "long": -95.4342, "short_name": "Opela", "full_name": "Opela Car Dealership"}, {"id": 31, "city": "New York City", "state": "New York", "st": "NY", "address": "5 Northfield Pass", "zip": "10131", "lat": 40.7808, "long": -73.9772, "short_name": "Fintone", "full_name": "Fintone Car Dealership"}, {"id": 32, "city": "Wilkes Barre", "state": "Pennsylvania", "st": "PA", "address": "3 Carey Junction", "zip": "18768", "lat": 41.2722, "long": -75.8801, "short_name": "Subin", "full_name": "Subin Car Dealership"}, {"id": 33, "city": "Des Moines", "state": "Iowa", "st": "IA", "address": "627 Cottonwood Circle", "zip": "50335", "lat": 41.6727, "long": -93.5722, "short_name": "Tres-Zap", "full_name": "Tres-Zap Car Dealership"}, {"id": 34, "city": "Silver Spring", "state": "Maryland", "st": "MD", "address": "8 Green Hill", "zip": "20904", "lat": 39.0668, "long": -76.9969, "short_name": "Gembucket", "full_name": "Gembucket Car Dealership"}, {"id": 35, "city": "Seattle", "state": "Washington", "st": "WA", "address": "9 Beilfuss Trail", "zip": "98158", "lat": 47.4497, "long": -122.3076, "short_name": "Treeflex", "full_name": "Treeflex Car Dealership"}, {"id": 36, "city": "Vienna", "state": "Virginia", "st": "VA", "address": "311 Paget Alley", "zip": "22184", "lat": 38.8318, "long": -77.2888, "short_name": "Latlux", "full_name": "Latlux Car Dealership"}, {"id": 37, "city": "Detroit", "state": "Michigan", "st": "MI", "address": "152 Moland Lane", "zip": "48224", "lat": 42.4098, "long": -82.9441, "short_name": "Ventosanzap", "full_name": "Ventosanzap Car Dealership"}, {"id": 38, "city": "Dallas", "state": "Texas", "st": "TX", "address": "821 New Castle Trail", "zip": "75226", "lat": 32.7887, "long": -96.7676, "short_name": "Zamit", "full_name": "Zamit Car Dealership"}, {"id": 39, "city": "Fresno", "state": "California", "st": "CA", "address": "990 Raven Road", "zip": "93740", "lat": 36.7464, "long": -119.6397, "short_name": "Stronghold", "full_name": "Stronghold Car Dealership"}, {"id": 40, "city": "Merrifield", "state": "Virginia", "st": "VA", "address": "89375 Main Trail", "zip": "22119", "lat": 38.8318, "long": -77.2888, "short_name": "Greenlam", "full_name": "Greenlam Car Dealership"}, {"id": 41, "city": "Baltimore", "state": "Maryland", "st": "MD", "address": "9 Sherman Hill", "zip": "21275", "lat": 39.2847, "long": -76.6205, "short_name": "Tres-Zap", "full_name": "Tres-Zap Car Dealership"}, {"id": 42, "city": "Jersey City", "state": "New Jersey", "st": "NJ", "address": "62 Manley Point", "zip": "07310", "lat": 40.7324, "long": -74.0431, "short_name": "Konklab", "full_name": "Konklab Car Dealership"}, {"id": 43, "city": "Atlanta", "state": "Georgia", "st": "GA", "address": "91 Declaration Avenue", "zip": "31119", "lat": 33.8913, "long": -84.0746, "short_name": "Opela", "full_name": "Opela Car Dealership"}, {"id": 44, "city": "Roanoke", "state": "Virginia", "st": "VA", "address": "0 Northview Point", "zip": "24014", "lat": 37.2327, "long": -79.9463, "short_name": "Veribet", "full_name": "Veribet Car Dealership"}, {"id": 45, "city": "Norfolk", "state": "Virginia", "st": "VA", "address": "283 Mockingbird Plaza", "zip": "23509", "lat": 36.8787, "long": -76.2604, "short_name": "Konklux", "full_name": "Konklux Car Dealership"}, {"id": 46, "city": "New Orleans", "state": "Louisiana", "st": "LA", "address": "527 Hayes Junction", "zip": "70165", "lat": 30.033, "long": -89.8826, "short_name": "Regrant", "full_name": "Regrant Car Dealership"}, {"id": 47, "city": "Stamford", "state": "Connecticut", "st": "CT", "address": "840 Pepper Wood Crossing", "zip": "06905", "lat": 41.0888, "long": -73.5435, "short_name": "Prodder", "full_name": "Prodder Car Dealership"}, {"id": 48, "city": "Tucson", "state": "Arizona", "st": "AZ", "address": "48610 Morning Street", "zip": "85710", "lat": 32.2138, "long": -110.824, "short_name": "It", "full_name": "It Car Dealership"}, {"id": 49, "city": "Athens", "state": "Georgia", "st": "GA", "address": "222 Grasskamp Plaza", "zip": "30605", "lat": 33.9321, "long": -83.3525, "short_name": "Veribet", "full_name": "Veribet Car Dealership"}, {"id": 50, "city": "Atlanta", "state": "Georgia", "st": "GA", "address": "76 Clove Trail", "zip": "30316", "lat": 33.7217, "long": -84.3339, "short_name": "Aerified", "full_name": "Aerified Car Dealership"}]}
HTTP 200
```

## Pertanyaan 10. Detail berdasarkan ID dealer

Berkas [getdealerbyid.txt](evidence/getdealerbyid.txt). Salin isi blok berikut.

```text
$ curl -sS --write-out '\nHTTP %{http_code}\n' http://127.0.0.1:8122/djangoapp/get_dealer_details/15
{"dealer": {"id": 15, "city": "San Antonio", "state": "Texas", "st": "TX", "address": "5057 Pankratz Hill", "zip": "78225", "lat": 29.3875, "long": -98.5245, "short_name": "Tempsoft", "full_name": "Tempsoft Car Dealership"}}
HTTP 200
```

## Pertanyaan 11. Dealer di Kansas

Berkas [getdealersbyState.txt](evidence/getdealersbyState.txt). Salin isi blok berikut.

```text
$ curl -sS --write-out '\nHTTP %{http_code}\n' http://127.0.0.1:8122/djangoapp/get_dealers/Kansas
{"dealers": [{"id": 8, "city": "Topeka", "state": "Kansas", "st": "KS", "address": "288 Larry Place", "zip": "66642", "lat": 39.0429, "long": -95.7697, "short_name": "Bytecard", "full_name": "Bytecard Car Dealership"}]}
HTTP 200
```

## Pertanyaan 12. Root masuk ke Django Admin

Unduh lalu unggah [admin_login.png](evidence/admin_login.png).

<https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/evidence/admin_login.png>

## Pertanyaan 13. Root keluar dari Django Admin

Unduh lalu unggah [admin_logout.png](evidence/admin_logout.png).

<https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/evidence/admin_logout.png>

## Pertanyaan 14. Merek dan model mobil (Tugas 14 dan 15)

Berkas [getallcarmakes.txt](evidence/getallcarmakes.txt). Salin isi blok berikut.

```text
$ curl -sS --write-out '\nHTTP %{http_code}\n' http://127.0.0.1:8122/djangoapp/get_cars
{"carMakes": [{"id": 3, "name": "Audi", "models": [{"id": 13, "name": "A3", "year": 2020, "bodyType": "Hatchback"}, {"id": 89, "name": "A3", "year": 2022, "bodyType": "Hatchback"}, {"id": 3, "name": "A4", "year": 2021, "bodyType": "Sedan"}, {"id": 33, "name": "A5", "year": 2020, "bodyType": "Convertible"}, {"id": 61, "name": "A5", "year": 2021, "bodyType": "Convertible"}, {"id": 56, "name": "A6", "year": 2022, "bodyType": "Sedan"}, {"id": 79, "name": "Q3", "year": 2020, "bodyType": "SUV"}, {"id": 107, "name": "Q3", "year": 2022, "bodyType": "SUV"}, {"id": 38, "name": "Q3", "year": 2023, "bodyType": "SUV"}, {"id": 8, "name": "Q5", "year": 2020, "bodyType": "SUV"}, {"id": 75, "name": "Q5", "year": 2022, "bodyType": "SUV"}, {"id": 94, "name": "Q7", "year": 2021, "bodyType": "SUV"}, {"id": 18, "name": "Q7", "year": 2023, "bodyType": "SUV"}, {"id": 66, "name": "Q8", "year": 2020, "bodyType": "SUV"}, {"id": 48, "name": "Q8", "year": 2021, "bodyType": "SUV"}, {"id": 70, "name": "S3", "year": 2023, "bodyType": "Sedan"}, {"id": 23, "name": "S5", "year": 2022, "bodyType": "Coupe"}, {"id": 84, "name": "S5", "year": 2023, "bodyType": "Coupe"}, {"id": 43, "name": "S7", "year": 2022, "bodyType": "Sedan"}, {"id": 28, "name": "TT", "year": 2021, "bodyType": "Convertible"}, {"id": 102, "name": "TT", "year": 2023, "bodyType": "Convertible"}]}, {"id": 2, "name": "Kia", "models": [{"id": 17, "name": "Cadenza", "year": 2020, "bodyType": "Sedan"}, {"id": 93, "name": "Cadenza", "year": 2022, "bodyType": "Sedan"}, {"id": 52, "name": "Forte", "year": 2020, "bodyType": "Sedan"}, {"id": 47, "name": "Forte", "year": 2022, "bodyType": "Sedan"}, {"id": 106, "name": "Forte", "year": 2023, "bodyType": "Sedan"}, {"id": 37, "name": "Niro", "year": 2020, "bodyType": "SUV"}, {"id": 55, "name": "Niro", "year": 2023, "bodyType": "SUV"}, {"id": 83, "name": "Optima", "year": 2020, "bodyType": "Sedan"}, {"id": 22, "name": "Optima", "year": 2023, "bodyType": "Sedan"}, {"id": 27, "name": "Rio", "year": 2022, "bodyType": "Hatchback"}, {"id": 74, "name": "Rio", "year": 2023, "bodyType": "Hatchback"}, {"id": 2, "name": "Seltos", "year": 2022, "bodyType": "SUV"}, {"id": 101, "name": "Soul", "year": 2020, "bodyType": "Hatchback"}, {"id": 65, "name": "Soul", "year": 2021, "bodyType": "Hatchback"}, {"id": 42, "name": "Soul", "year": 2023, "bodyType": "Hatchback"}, {"id": 12, "name": "Sportage", "year": 2021, "bodyType": "SUV"}, {"id": 88, "name": "Sportage", "year": 2023, "bodyType": "SUV"}, {"id": 32, "name": "Stinger", "year": 2021, "bodyType": "Sedan"}, {"id": 60, "name": "Stinger", "year": 2022, "bodyType": "Sedan"}, {"id": 69, "name": "Telluride", "year": 2020, "bodyType": "SUV"}, {"id": 7, "name": "Telluride", "year": 2021, "bodyType": "SUV"}]}, {"id": 4, "name": "Mercedes", "models": [{"id": 49, "name": "A-Class", "year": 2020, "bodyType": "Sedan"}, {"id": 108, "name": "A-Class", "year": 2021, "bodyType": "Sedan"}, {"id": 53, "name": "A-Class", "year": 2022, "bodyType": "Sedan"}, {"id": 67, "name": "AMG GT", "year": 2023, "bodyType": "Coupe"}, {"id": 76, "name": "C-Class", "year": 2021, "bodyType": "Sedan"}, {"id": 9, "name": "C-Class", "year": 2023, "bodyType": "Sedan"}, {"id": 29, "name": "CLA", "year": 2020, "bodyType": "Sedan"}, {"id": 103, "name": "CLA", "year": 2022, "bodyType": "Sedan"}, {"id": 90, "name": "E-Class", "year": 2021, "bodyType": "Sedan"}, {"id": 14, "name": "E-Class", "year": 2023, "bodyType": "Sedan"}, {"id": 57, "name": "GLA", "year": 2021, "bodyType": "SUV"}, {"id": 34, "name": "GLA", "year": 2023, "bodyType": "SUV"}, {"id": 44, "name": "GLB", "year": 2021, "bodyType": "SUV"}, {"id": 95, "name": "GLC", "year": 2020, "bodyType": "SUV"}, {"id": 19, "name": "GLC", "year": 2022, "bodyType": "SUV"}, {"id": 80, "name": "GLC", "year": 2023, "bodyType": "SUV"}, {"id": 4, "name": "GLE", "year": 2020, "bodyType": "SUV"}, {"id": 39, "name": "GLE Coupe", "year": 2022, "bodyType": "SUV"}, {"id": 62, "name": "GLS", "year": 2020, "bodyType": "SUV"}, {"id": 98, "name": "GLS", "year": 2023, "bodyType": "SUV"}, {"id": 71, "name": "M-Class", "year": 2022, "bodyType": "SUV"}, {"id": 24, "name": "S-Class", "year": 2021, "bodyType": "Sedan"}, {"id": 85, "name": "S-Class", "year": 2022, "bodyType": "Sedan"}]}, {"id": 1, "name": "Nissan", "models": [{"id": 73, "name": "370Z", "year": 2020, "bodyType": "Coupe"}, {"id": 26, "name": "370Z", "year": 2023, "bodyType": "Coupe"}, {"id": 87, "name": "Altima", "year": 2020, "bodyType": "Sedan"}, {"id": 11, "name": "Altima", "year": 2022, "bodyType": "Sedan"}, {"id": 36, "name": "Armada", "year": 2021, "bodyType": "SUV"}, {"id": 110, "name": "Armada", "year": 2022, "bodyType": "SUV"}, {"id": 97, "name": "Cube", "year": 2022, "bodyType": "Hatchback"}, {"id": 59, "name": "Cube", "year": 2023, "bodyType": "Hatchback"}, {"id": 100, "name": "Juke", "year": 2021, "bodyType": "SUV"}, {"id": 64, "name": "Juke", "year": 2022, "bodyType": "SUV"}, {"id": 46, "name": "Juke", "year": 2023, "bodyType": "SUV"}, {"id": 16, "name": "Maxima", "year": 2021, "bodyType": "Sedan"}, {"id": 92, "name": "Maxima", "year": 2023, "bodyType": "Sedan"}, {"id": 21, "name": "Murano", "year": 2020, "bodyType": "SUV"}, {"id": 82, "name": "Murano", "year": 2021, "bodyType": "SUV"}, {"id": 1, "name": "Pathfinder", "year": 2023, "bodyType": "SUV"}, {"id": 6, "name": "Rogue", "year": 2022, "bodyType": "SUV"}, {"id": 41, "name": "Sentra", "year": 2020, "bodyType": "Sedan"}, {"id": 105, "name": "Versa", "year": 2020, "bodyType": "Sedan"}, {"id": 51, "name": "Versa", "year": 2021, "bodyType": "Sedan"}, {"id": 31, "name": "Versa", "year": 2022, "bodyType": "Sedan"}, {"id": 78, "name": "Versa", "year": 2023, "bodyType": "Sedan"}]}, {"id": 5, "name": "Toyota", "models": [{"id": 45, "name": "4Runner", "year": 2020, "bodyType": "SUV"}, {"id": 99, "name": "4Runner", "year": 2022, "bodyType": "SUV"}, {"id": 63, "name": "4Runner", "year": 2023, "bodyType": "SUV"}, {"id": 40, "name": "Avalon", "year": 2021, "bodyType": "Sedan"}, {"id": 68, "name": "Avalon", "year": 2022, "bodyType": "Sedan"}, {"id": 5, "name": "Camry", "year": 2023, "bodyType": "Sedan"}, {"id": 20, "name": "Corolla", "year": 2021, "bodyType": "Sedan"}, {"id": 81, "name": "Corolla", "year": 2022, "bodyType": "Sedan"}, {"id": 77, "name": "Highlander", "year": 2020, "bodyType": "SUV"}, {"id": 10, "name": "Highlander", "year": 2022, "bodyType": "SUV"}, {"id": 72, "name": "Land Cruiser", "year": 2021, "bodyType": "SUV"}, {"id": 109, "name": "Prius", "year": 2020, "bodyType": "Hatchback"}, {"id": 54, "name": "Prius", "year": 2021, "bodyType": "Hatchback"}, {"id": 35, "name": "Prius", "year": 2022, "bodyType": "Hatchback"}, {"id": 91, "name": "RAV4", "year": 2020, "bodyType": "SUV"}, {"id": 15, "name": "RAV4", "year": 2022, "bodyType": "SUV"}, {"id": 25, "name": "Sienna", "year": 2020, "bodyType": "Minivan"}, {"id": 86, "name": "Sienna", "year": 2021, "bodyType": "Minivan"}, {"id": 104, "name": "Tacoma", "year": 2021, "bodyType": "Pickup"}, {"id": 30, "name": "Tacoma", "year": 2023, "bodyType": "Pickup"}, {"id": 50, "name": "Tundra", "year": 2023, "bodyType": "Pickup"}, {"id": 58, "name": "Yaris", "year": 2020, "bodyType": "Hatchback"}, {"id": 96, "name": "Yaris", "year": 2023, "bodyType": "Hatchback"}]}]}
HTTP 200
```

## Pertanyaan 15. Sentimen untuk Fantastic services

Berkas [analyzereview.txt](evidence/analyzereview.txt). Salin isi blok berikut.

```text
$ curl -sS --write-out '\nHTTP %{http_code}\n' -G --data-urlencode 'text=Fantastic services' http://127.0.0.1:8122/djangoapp/analyzereview
{"compound": 0.5574, "sentiment": "positive"}
HTTP 200
```

## Pertanyaan 16. Dealer sebelum login

Unduh lalu unggah [get_dealers.png](evidence/get_dealers.png).

<https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/evidence/get_dealers.png>

## Pertanyaan 17. Dealer setelah login

Unduh lalu unggah [get_dealers_loggedin.png](evidence/get_dealers_loggedin.png).

<https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/evidence/get_dealers_loggedin.png>

## Pertanyaan 18. Dealer terfilter berdasarkan negara bagian

Unduh lalu unggah [dealersbystate.png](evidence/dealersbystate.png).

<https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/evidence/dealersbystate.png>

## Pertanyaan 19. Detail dealer dan ulasan

Unduh lalu unggah [dealer_id_reviews.png](evidence/dealer_id_reviews.png).

<https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/evidence/dealer_id_reviews.png>

## Pertanyaan 20. Formulir ulasan sebelum dikirim

Unduh lalu unggah [dealership_review_submission.png](evidence/dealership_review_submission.png).

<https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/evidence/dealership_review_submission.png>

## Pertanyaan 21. Ulasan yang telah diposting

Unduh lalu unggah [added_review.png](evidence/added_review.png).

<https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/evidence/added_review.png>

## Pertanyaan 22. GitHub Actions CI

Berkas [CICD.txt](evidence/CICD.txt). Salin isi blok berikut.

```text
PS> $run = Invoke-RestMethod 'https://api.github.com/repos/restauwoi/xrwvm-fullstack_developer_capstone/actions/runs/47514765903' -Headers $githubHeaders
PS> $run | Select-Object name,head_sha,status,conclusion,html_url | Format-List
name       : Cars Dealership CI
head_sha   : 04ef1f7888a9af5217edce83a12ee83cdea32905
status     : completed
conclusion : success
html_url   : https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/actions/runs/47514765903

PS> $jobs = Invoke-RestMethod 'https://api.github.com/repos/restauwoi/xrwvm-fullstack_developer_capstone/actions/runs/47514765903/jobs' -Headers $githubHeaders
PS> $jobs.jobs[0].steps | Select-Object number,name,status,conclusion | Format-Table -AutoSize

number name                                                   status    conclusion
------ ----                                                   ------    ----------
     1 Set up job                                             completed success
     2 Check out the project                                  completed success
     3 Build and start Django, React, Node, MongoDB and Flask completed success
     4 Check Django and migrations                            completed success
     5 Verify the API through Django                          completed success
     6 Capture service logs                                   completed skipped
     7 Stop containers                                        completed success
    14 Post Check out the project                             completed success
    15 Complete job                                           completed success
```

## Pertanyaan 23. URL deployment

<https://feeling-sri-eligible-joke.trycloudflare.com/>

Berkas [deploymentURL.txt](evidence/deploymentURL.txt).

## Pertanyaan 24. Halaman utama deployment

Unduh lalu unggah [deployed_landingpage.png](evidence/deployed_landingpage.png).

<https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/evidence/deployed_landingpage.png>

## Pertanyaan 25. Deployment setelah login

Unduh lalu unggah [deployed_loggedin.png](evidence/deployed_loggedin.png).

<https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/evidence/deployed_loggedin.png>

## Pertanyaan 26. Detail dealer di deployment

Unduh lalu unggah [deployed_dealer_detail.png](evidence/deployed_dealer_detail.png).

<https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/evidence/deployed_dealer_detail.png>

## Pertanyaan 27. Ulasan di deployment

Unduh lalu unggah [deployed_add_review.png](evidence/deployed_add_review.png).

<https://github.com/restauwoi/xrwvm-fullstack_developer_capstone/blob/main/evidence/deployed_add_review.png>
