# Backend (Django + DRF)

Setup (Windows):

```bash
python -m venv venv
venv\Scripts\activate
python -m pip install --upgrade pip
pip install -r requirements.txt
# then create the django project and apps if you haven't: 
# django-admin startproject backend .
# python manage.py startapp accounts
# python manage.py startapp products
# python manage.py startapp carts
# python manage.py startapp orders
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

See `.env.example` for environment variables. Replace values and copy to `.env`.
