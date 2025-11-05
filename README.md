# MealPlanner Django Application

A comprehensive Django web application for managing recipes, planning meals, and generating shopping lists.

## Features

### Core Functionality
- **User Authentication**: Sign up, login, logout using Django's built-in auth system
- **Recipe Management**: Create, edit, delete recipes with ingredients, instructions, and tags
- **Meal Planning**: Create weekly meal plans and assign recipes to specific dates and meal types
- **Shopping List Generation**: Automatically generate shopping lists from meal plans with quantity aggregation
- **CSV Export**: Export shopping lists as CSV files

### API Features
- RESTful API built with Django REST Framework
- Token-based authentication
- Advanced filtering and search capabilities
- Pagination support
- Comprehensive error handling

## Tech Stack

- **Backend**: Django 4.2.7 + Django REST Framework
- **Database**: PostgreSQL
- **Authentication**: Django built-in auth + DRF Token Authentication
- **Containerization**: Docker + Docker Compose
- **Frontend**: Django templates with Bootstrap (basic UI included)

## Quick Start with Docker

### Prerequisites
- Docker and Docker Compose installed
- Git

### Setup

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd mealplanner
   \`\`\`

2. **Start the application**
   \`\`\`bash
   docker-compose up --build
   \`\`\`

   This will:
   - Build the Django application
   - Start PostgreSQL database
   - Run database migrations
   - Start the development server on http://localhost:8000

3. **Create a superuser** (in a new terminal)
   \`\`\`bash
   docker-compose exec web python manage.py createsuperuser
   \`\`\`

4. **Load sample data** (optional)
   \`\`\`bash
   docker-compose exec web python scripts/create_sample_data.py
   \`\`\`

5. **Access the application**
   - API Root: http://localhost:8000/api/
   - Admin Panel: http://localhost:8000/admin/
   - API Documentation: Available through browsable API

## API Endpoints

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout
- `GET /api/auth/profile/` - Get user profile
- `PUT /api/auth/profile/update/` - Update user profile

### Recipes
- `GET /api/recipes/` - List user's recipes
- `POST /api/recipes/` - Create new recipe
- `GET /api/recipes/{id}/` - Get recipe details
- `PUT /api/recipes/{id}/` - Update recipe
- `DELETE /api/recipes/{id}/` - Delete recipe
- `GET /api/recipes/quick_recipes/` - Get recipes ≤ 30 minutes
- `GET /api/recipes/by_tag/?tag=<tag_name>` - Filter recipes by tag

### Tags
- `GET /api/tags/` - List user's tags
- `POST /api/tags/` - Create new tag
- `GET /api/tags/{id}/` - Get tag details
- `PUT /api/tags/{id}/` - Update tag
- `DELETE /api/tags/{id}/` - Delete tag

### Ingredients
- `GET /api/ingredients/` - List all ingredients
- `GET /api/ingredients/{id}/` - Get ingredient details

### Meal Plans
- `GET /api/meal-plans/` - List user's meal plans
- `POST /api/meal-plans/` - Create new meal plan
- `GET /api/meal-plans/{id}/` - Get meal plan details
- `PUT /api/meal-plans/{id}/` - Update meal plan
- `DELETE /api/meal-plans/{id}/` - Delete meal plan
- `POST /api/meal-plans/create_weekly/` - Create weekly meal plan template
- `GET /api/meal-plans/{id}/calendar_view/` - Get meal plan in calendar format
- `POST /api/meal-plans/{id}/add_meal/` - Add meal to plan
- `DELETE /api/meal-plans/{id}/remove_meal/` - Remove meal from plan
- `GET /api/meal-plans/current_week/` - Get current week's meal plans
- `GET /api/meal-plans/upcoming/` - Get upcoming meal plans

### Shopping Lists
- `GET /api/meal-plans/{id}/shopping_list/` - Generate shopping list for meal plan
- `GET /api/meal-plans/{id}/shopping_list_csv/` - Download shopping list as CSV
- `POST /api/meal-plans/combined_shopping_list/` - Generate combined shopping list for multiple meal plans
- `POST /api/meal-plans/combined_shopping_list_csv/` - Download combined shopping list as CSV

### Meals
- `GET /api/meals/` - List user's meals
- `POST /api/meals/` - Create new meal
- `GET /api/meals/{id}/` - Get meal details
- `PUT /api/meals/{id}/` - Update meal
- `DELETE /api/meals/{id}/` - Delete meal
- `GET /api/meals/today/` - Get today's meals
- `GET /api/meals/this_week/` - Get this week's meals

## Database Models

### User (Django default)
- Built-in Django User model

### Tag
- `name`: Tag name
- `user`: Foreign key to User
- `created_at`: Creation timestamp

### Ingredient
- `name`: Ingredient name (global, normalized)
- `created_at`: Creation timestamp

### Recipe
- `user`: Foreign key to User
- `title`: Recipe title
- `description`: Recipe description
- `instructions`: Cooking instructions
- `servings`: Number of servings
- `cook_time_minutes`: Cooking time in minutes
- `tags`: Many-to-many relationship with Tag
- `created_at`, `updated_at`: Timestamps

### RecipeIngredient
- `recipe`: Foreign key to Recipe
- `ingredient`: Foreign key to Ingredient
- `quantity`: Ingredient quantity (float)
- `unit`: Unit of measurement (string)
- `note`: Optional note (e.g., "chopped", "to taste")

### MealPlan
- `user`: Foreign key to User
- `name`: Meal plan name
- `start_date`: Plan start date
- `end_date`: Plan end date
- `created_at`, `updated_at`: Timestamps

### Meal
- `meal_plan`: Foreign key to MealPlan
- `recipe`: Foreign key to Recipe
- `date`: Meal date
- `meal_type`: Choice field (breakfast, lunch, dinner, snack)
- `servings`: Number of servings for this meal

## Development

### Local Development (without Docker)

1. **Setup virtual environment**
   \`\`\`bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   pip install -r requirements.txt
   \`\`\`

3. **Setup PostgreSQL database**
   - Install PostgreSQL
   - Create database named `mealplanner`
   - Update database settings in `mealplanner/settings.py`

4. **Run migrations**
   \`\`\`bash
   python manage.py migrate
   \`\`\`

5. **Create superuser**
   \`\`\`bash
   python manage.py createsuperuser
   \`\`\`

6. **Run development server**
   \`\`\`bash
   python manage.py runserver
   \`\`\`

### Environment Variables

Create a `.env` file based on `.env.example`:

\`\`\`env
SECRET_KEY=your-secret-key-here
DEBUG=True
DB_NAME=mealplanner
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432
\`\`\`

## API Usage Examples

### Authentication
\`\`\`bash
# Register
curl -X POST http://localhost:8000/api/auth/register/ \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "email": "test@example.com", "password": "testpass123", "password_confirm": "testpass123"}'

# Login
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "testpass123"}'
\`\`\`

### Create Recipe
\`\`\`bash
curl -X POST http://localhost:8000/api/recipes/ \
  -H "Content-Type: application/json" \
  -H "Authorization: Token YOUR_TOKEN_HERE" \
  -d '{
    "title": "Scrambled Eggs",
    "description": "Simple scrambled eggs",
    "instructions": "1. Crack eggs\n2. Cook in pan",
    "servings": 2,
    "cook_time_minutes": 10,
    "ingredients_data": [
      {"ingredient_name": "eggs", "quantity": 4, "unit": "pieces"},
      {"ingredient_name": "butter", "quantity": 1, "unit": "tbsp"}
    ]
  }'
\`\`\`

### Create Meal Plan
\`\`\`bash
curl -X POST http://localhost:8000/api/meal-plans/ \
  -H "Content-Type: application/json" \
  -H "Authorization: Token YOUR_TOKEN_HERE" \
  -d '{
    "name": "This Week",
    "start_date": "2024-01-01",
    "end_date": "2024-01-07",
    "meals_data": [
      {"recipe": 1, "date": "2024-01-01", "meal_type": "breakfast", "servings": 2}
    ]
  }'
\`\`\`

### Generate Shopping List
\`\`\`bash
curl -X GET http://localhost:8000/api/meal-plans/1/shopping_list/ \
  -H "Authorization: Token YOUR_TOKEN_HERE"
\`\`\`

## Testing

The application includes sample data creation script for testing:

\`\`\`bash
docker-compose exec web python scripts/create_sample_data.py
\`\`\`

This creates:
- Test user (username: `testuser`, password: `testpass123`)
- Sample recipes with ingredients
- Sample meal plan with meals
- Tags and ingredients

## Production Deployment

For production deployment:

1. Use `Dockerfile.prod` for production builds
2. Set proper environment variables
3. Use a production-grade database
4. Configure static file serving
5. Set up proper logging
6. Use HTTPS

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
