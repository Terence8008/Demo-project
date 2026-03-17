# Task Manager App

A full-stack task manager app built with Django REST Framework, PostgreSQL and a React frontend containerised with Docker.

## Tech Stack

- **Frontend:** React, Nginx
- **Backend:** Django, Django REST Framework
- **Database:** PostgreSQL
- **Infrastructure:** Docker, Docker Compose

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

## Setup & Installation

### 1. Clone the repo
bashgit clone <your-repo-url>
cd <project-folder>

### 2. Create the backend `.env` file (Only if it does not exist in the folder)

Create a `.env` file inside the `backend/` folder:

```dotenv
DEBUG=True
SECRET_KEY=super-secret-for-demo-only-1234567890
DATABASE_NAME=taskdb
DATABASE_USER=taskuser
DATABASE_PASSWORD=strongpassword123
DATABASE_HOST=db
DATABASE_PORT=5432
ALLOWED_HOSTS=localhost,127.0.0.1
```

### 3. Start the app

```bash
docker compose up --build
```

This will:
- Start the PostgreSQL database
- Run Django migrations automatically
- Serve the backend at `http://localhost:8000`
- Serve the frontend at `http://localhost:3000`

### 4. Stopping the app

```bash
docker compose down
```

To also wipe the database volume (fresh start):

```bash
docker compose down -v
```

## Useful Commands (If there is error)

```bash
# Run migrations manually
docker compose exec backend python manage.py migrate

# Create new migrations after model changes
docker compose exec backend python manage.py makemigrations api

# Open Django shell
docker compose exec backend python manage.py shell

# View logs
docker compose logs -f backend
```