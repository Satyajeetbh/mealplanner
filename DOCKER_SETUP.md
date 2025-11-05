# Running MealPlanner Locally with Docker

This guide will help you run the complete MealPlanner application (Next.js frontend + Django backend + PostgreSQL database) using Docker.

## Prerequisites

- Docker and Docker Compose installed on your machine
  - [Download Docker Desktop](https://www.docker.com/products/docker-desktop)
- The downloaded ZIP file extracted to a folder

## Quick Start

### 1. Navigate to the Project Directory

\`\`\`bash
cd path/to/extracted/mealplanner
\`\`\`

### 2. Copy Environment Variables

\`\`\`bash
cp .env.example .env
\`\`\`

### 3. Start All Services

\`\`\`bash
docker-compose up --build
\`\`\`

This command will:
- Build Docker images for the backend and frontend
- Start PostgreSQL database on port 5432
- Start Django backend on port 8000
- Start Next.js frontend on port 3000
- Run database migrations automatically

### 4. Access the Application

Once everything is running, open your browser and navigate to:

\`\`\`
http://localhost:3000
\`\`\`

### 5. Create a Superuser (Optional)

To access the Django admin panel, create a superuser account in another terminal:

\`\`\`bash
docker exec -it mealplanner_backend python manage.py createsuperuser
\`\`\`

Then access the admin at: `http://localhost:8000/admin`

## Available URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api
- **Django Admin**: http://localhost:8000/admin
- **Database**: localhost:5432

## Common Commands

### Stop All Services

\`\`\`bash
docker-compose down
\`\`\`

### Stop and Remove All Data (including database)

\`\`\`bash
docker-compose down -v
\`\`\`

### View Logs

\`\`\`bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db
\`\`\`

### Access Backend Container Shell

\`\`\`bash
docker exec -it mealplanner_backend bash
\`\`\`

### Access Frontend Container Shell

\`\`\`bash
docker exec -it mealplanner_frontend sh
\`\`\`

### Run Django Management Commands

\`\`\`bash
docker exec -it mealplanner_backend python manage.py [command]
\`\`\`

Examples:
\`\`\`bash
# Create superuser
docker exec -it mealplanner_backend python manage.py createsuperuser

# Run migrations
docker exec -it mealplanner_backend python manage.py migrate

# Load sample data
docker exec -it mealplanner_backend python manage.py setup_dev
\`\`\`

## Troubleshooting

### Port Already in Use

If port 3000, 8000, or 5432 is already in use, modify the port mappings in `docker-compose.yml`:

\`\`\`yaml
services:
  db:
    ports:
      - "5433:5432"  # Use 5433 instead of 5432
  backend:
    ports:
      - "8001:8000"  # Use 8001 instead of 8000
  frontend:
    ports:
      - "3001:3000"  # Use 3001 instead of 3000
\`\`\`

### Database Connection Issues

Ensure the database is healthy before the backend starts:

\`\`\`bash
docker-compose up db  # Start only the database first
# Wait 10 seconds for it to be ready, then in another terminal:
docker-compose up backend frontend
\`\`\`

### Frontend Can't Connect to Backend

The frontend should use `http://backend:8000` inside Docker. This is automatically set via the `NEXT_PUBLIC_API_URL` environment variable. If you need to connect from your browser at localhost, ensure you're using `http://localhost:8000` in your browser requests.

### Rebuild Everything Fresh

\`\`\`bash
docker-compose down -v
docker-compose up --build
\`\`\`

## Development Tips

### Auto-reload on Code Changes

Both services have volumes configured to auto-reload:
- Backend: Changes to Django files trigger Django's development reload
- Frontend: Changes to Next.js files trigger hot module reloading

### View Database

You can connect to PostgreSQL using any database client:
- **Host**: localhost
- **Port**: 5432
- **Database**: mealplanner
- **Username**: postgres
- **Password**: postgres

## Next Steps

1. Create an account through the frontend signup page
2. Create some recipes
3. Create meal plans and add recipes to dates
4. Generate shopping lists

Happy meal planning!
