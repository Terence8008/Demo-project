FROM python:3.12-slim

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Set work directory
WORKDIR /app

# Install system dependencies for psycopg2
RUN apt-get update && apt-get install -y \
    libpq-dev gcc && \
    rm -rf /var/lib/apt/lists/*

# Upgrade pip and install Python dependencies
COPY requirements.txt .
RUN pip install --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

# Copy project
COPY . .

# Expose port 
EXPOSE 8000

# Run migrations + server (for dev; in prod use gunicorn)
CMD ["python", "-c", "\
import time, os, sys; \
from django.db import connection; \
from django.db.utils import OperationalError; \
print('Waiting for PostgreSQL...'); \
max_attempts = 30; \
for i in range(max_attempts): \
    try: \
        connection.ensure_connection(); \
        print('PostgreSQL is ready!'); \
        break; \
    except OperationalError: \
        print(f'Attempt {i+1}/{max_attempts}...'); \
        time.sleep(2); \
else: \
    print('PostgreSQL never became ready'); \
    sys.exit(1); \
os.system('python manage.py migrate'); \
os.system('python manage.py runserver 0.0.0.0:8000') \
"]

