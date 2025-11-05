# Software Requirements Specification (SRS)
## MealPlanner Django Application

**Document Version:** 1.0  
**Date:** 2025-01-15  
**Project Name:** MealPlanner  
**Project Type:** Web Application (Backend API + Web Interface)

---

## 1. Introduction

### 1.1 Purpose
This Software Requirements Specification (SRS) document describes the functional and non-functional requirements for the MealPlanner Django application. The document is intended for developers, project managers, and stakeholders to understand the scope, features, and technical specifications of the system.

### 1.2 Scope
The MealPlanner application is a comprehensive web-based meal planning and recipe management system that enables users to:
- Manage personal recipe collections
- Plan weekly meals
- Generate automated shopping lists
- Export shopping lists in multiple formats

### 1.3 Document Organization
This SRS is organized into the following sections:
- Overall Description
- Specific Requirements (Functional & Non-Functional)
- System Architecture
- Data Requirements
- API Specifications
- Constraints and Assumptions
- Future Enhancements

---

## 2. Overall Description

### 2.1 Product Perspective
MealPlanner is a standalone web application built with Django and Django REST Framework. It provides both a RESTful API for programmatic access and a web interface for user interaction. The system is designed to be scalable, maintainable, and user-friendly.

### 2.2 Product Features
- **User Authentication**: Secure user registration and login
- **Recipe Management**: Create, read, update, delete recipes with ingredients
- **Meal Planning**: Plan meals for specific dates and meal types
- **Shopping List Generation**: Automatic aggregation of ingredients from meal plans
- **Data Export**: CSV export functionality for shopping lists
- **Advanced Search & Filtering**: Find recipes by tags, ingredients, and preparation time
- **Admin Interface**: Django admin for system management

### 2.3 User Classes and Characteristics

#### 2.3.1 End Users
- **Description**: Individuals who use the application to plan meals and manage recipes
- **Characteristics**: May have varying technical proficiency levels
- **Responsibilities**: Create recipes, plan meals, generate shopping lists

#### 2.3.2 Administrators
- **Description**: System administrators who manage the application
- **Characteristics**: Technical users with database and system knowledge
- **Responsibilities**: User management, system monitoring, data maintenance

#### 2.3.3 API Consumers
- **Description**: Third-party applications or services consuming the API
- **Characteristics**: Developers integrating with the MealPlanner system
- **Responsibilities**: Implement API calls according to specifications

### 2.4 Operating Environment
- **Server**: Linux-based server (Docker container)
- **Database**: PostgreSQL 12+
- **Web Server**: Django development server (production: Gunicorn/Nginx)
- **Browser**: Modern browsers supporting HTML5, CSS3, JavaScript
- **Network**: Internet connectivity required

### 2.5 Design and Implementation Constraints
- Built with Django 4.2.7 and Django REST Framework
- PostgreSQL database requirement
- Docker containerization for deployment
- RESTful API architecture
- Token-based authentication for API access

---

## 3. Functional Requirements

### 3.1 User Authentication (FR-1)

#### FR-1.1 User Registration
- **Description**: Users shall be able to create new accounts
- **Inputs**: Username, email, password, password confirmation
- **Processing**: Validate inputs, hash password, create user record
- **Outputs**: Success/error message, authentication token
- **Constraints**: Username must be unique, password must meet security requirements

#### FR-1.2 User Login
- **Description**: Users shall be able to authenticate with credentials
- **Inputs**: Username/email, password
- **Processing**: Validate credentials against database
- **Outputs**: Authentication token, user profile information
- **Constraints**: Failed attempts should be logged

#### FR-1.3 User Logout
- **Description**: Users shall be able to invalidate their session
- **Inputs**: Authentication token
- **Processing**: Invalidate token in database
- **Outputs**: Confirmation message
- **Constraints**: Token must be valid

#### FR-1.4 User Profile Management
- **Description**: Users shall be able to view and update their profile
- **Inputs**: User data (email, name, preferences)
- **Processing**: Validate and update user record
- **Outputs**: Updated profile information
- **Constraints**: Email must be unique

### 3.2 Recipe Management (FR-2)

#### FR-2.1 Create Recipe
- **Description**: Users shall be able to create new recipes
- **Inputs**: Title, description, instructions, servings, cook time, ingredients, tags
- **Processing**: Validate inputs, create recipe record, link ingredients
- **Outputs**: Recipe ID, confirmation message
- **Constraints**: Title is required, ingredients must exist or be created

#### FR-2.2 Read Recipe
- **Description**: Users shall be able to view recipe details
- **Inputs**: Recipe ID
- **Processing**: Retrieve recipe and associated ingredients
- **Outputs**: Complete recipe information including ingredients with quantities
- **Constraints**: User can only view their own recipes

#### FR-2.3 Update Recipe
- **Description**: Users shall be able to modify existing recipes
- **Inputs**: Recipe ID, updated fields
- **Processing**: Validate inputs, update recipe record
- **Outputs**: Updated recipe information
- **Constraints**: User must be recipe owner

#### FR-2.4 Delete Recipe
- **Description**: Users shall be able to remove recipes
- **Inputs**: Recipe ID
- **Processing**: Delete recipe and associated relationships
- **Outputs**: Confirmation message
- **Constraints**: User must be recipe owner, cascading deletes handled

#### FR-2.5 List Recipes
- **Description**: Users shall be able to view all their recipes
- **Inputs**: Optional filters (tags, search term, prep time)
- **Processing**: Query recipes with filters, paginate results
- **Outputs**: List of recipes with pagination
- **Constraints**: Only user's own recipes displayed

#### FR-2.6 Search Recipes
- **Description**: Users shall be able to search recipes by name and ingredients
- **Inputs**: Search query
- **Processing**: Full-text search across recipe titles and descriptions
- **Outputs**: Matching recipes
- **Constraints**: Case-insensitive search

#### FR-2.7 Filter by Tags
- **Description**: Users shall be able to filter recipes by tags
- **Inputs**: Tag name(s)
- **Processing**: Query recipes with specified tags
- **Outputs**: Filtered recipe list
- **Constraints**: Multiple tag filtering supported

#### FR-2.8 Quick Recipes Filter
- **Description**: Users shall be able to find recipes with ≤30 minutes prep time
- **Inputs**: None (predefined filter)
- **Processing**: Query recipes with cook_time_minutes ≤ 30
- **Outputs**: Quick recipes list
- **Constraints**: Useful for weeknight dinners

### 3.3 Ingredient Management (FR-3)

#### FR-3.1 Global Ingredient Database
- **Description**: System shall maintain a normalized global ingredient database
- **Inputs**: Ingredient name (auto-created when adding to recipes)
- **Processing**: Check for duplicates, create if new
- **Outputs**: Ingredient ID
- **Constraints**: Prevents duplicate ingredients

#### FR-3.2 View Ingredients
- **Description**: Users shall be able to view available ingredients
- **Inputs**: Optional search/filter
- **Processing**: Query ingredient database
- **Outputs**: List of ingredients
- **Constraints**: Read-only for end users

### 3.4 Tag Management (FR-4)

#### FR-4.1 Create Tag
- **Description**: Users shall be able to create custom tags
- **Inputs**: Tag name
- **Processing**: Validate uniqueness per user, create tag record
- **Outputs**: Tag ID, confirmation message
- **Constraints**: Tag name must be unique per user

#### FR-4.2 List Tags
- **Description**: Users shall be able to view their tags
- **Inputs**: None
- **Processing**: Query user's tags
- **Outputs**: List of tags
- **Constraints**: Only user's own tags displayed

#### FR-4.3 Update Tag
- **Description**: Users shall be able to modify tag names
- **Inputs**: Tag ID, new name
- **Processing**: Validate and update tag
- **Outputs**: Updated tag information
- **Constraints**: User must be tag owner

#### FR-4.4 Delete Tag
- **Description**: Users shall be able to remove tags
- **Inputs**: Tag ID
- **Processing**: Delete tag, update associated recipes
- **Outputs**: Confirmation message
- **Constraints**: User must be tag owner

### 3.5 Meal Planning (FR-5)

#### FR-5.1 Create Meal Plan
- **Description**: Users shall be able to create weekly meal plans
- **Inputs**: Plan name, start date, end date
- **Processing**: Validate date range, create meal plan record
- **Outputs**: Meal plan ID, confirmation message
- **Constraints**: End date must be after start date

#### FR-5.2 Read Meal Plan
- **Description**: Users shall be able to view meal plan details
- **Inputs**: Meal plan ID
- **Processing**: Retrieve meal plan and associated meals
- **Outputs**: Complete meal plan with all meals
- **Constraints**: User can only view their own plans

#### FR-5.3 Update Meal Plan
- **Description**: Users shall be able to modify meal plans
- **Inputs**: Meal plan ID, updated fields
- **Processing**: Validate and update meal plan
- **Outputs**: Updated meal plan information
- **Constraints**: User must be plan owner

#### FR-5.4 Delete Meal Plan
- **Description**: Users shall be able to remove meal plans
- **Inputs**: Meal plan ID
- **Processing**: Delete meal plan and associated meals
- **Outputs**: Confirmation message
- **Constraints**: User must be plan owner

#### FR-5.5 List Meal Plans
- **Description**: Users shall be able to view all their meal plans
- **Inputs**: Optional filters (date range, status)
- **Processing**: Query meal plans with filters
- **Outputs**: List of meal plans with pagination
- **Constraints**: Only user's own plans displayed

#### FR-5.6 Get Current Week Meal Plan
- **Description**: Users shall be able to quickly access current week's plan
- **Inputs**: None (system date used)
- **Processing**: Query meal plans for current week
- **Outputs**: Current week's meal plan
- **Constraints**: Automatic date calculation

#### FR-5.7 Calendar View
- **Description**: Users shall be able to view meal plan in calendar format
- **Inputs**: Meal plan ID
- **Processing**: Format meals by date and meal type
- **Outputs**: Calendar-structured meal data
- **Constraints**: Organized by date and meal type

### 3.6 Meal Management (FR-6)

#### FR-6.1 Add Meal to Plan
- **Description**: Users shall be able to add recipes to meal plans
- **Inputs**: Meal plan ID, recipe ID, date, meal type, servings
- **Processing**: Validate date within plan range, create meal record
- **Outputs**: Meal ID, confirmation message
- **Constraints**: Date must be within meal plan date range

#### FR-6.2 Remove Meal from Plan
- **Description**: Users shall be able to remove meals from plans
- **Inputs**: Meal ID
- **Processing**: Delete meal record
- **Outputs**: Confirmation message
- **Constraints**: User must be plan owner

#### FR-6.3 Update Meal
- **Description**: Users shall be able to modify meal details
- **Inputs**: Meal ID, updated fields (servings, date, meal type)
- **Processing**: Validate and update meal record
- **Outputs**: Updated meal information
- **Constraints**: Date must remain within plan range

#### FR-6.4 View Today's Meals
- **Description**: Users shall be able to see today's scheduled meals
- **Inputs**: None (system date used)
- **Processing**: Query meals for current date
- **Outputs**: List of today's meals
- **Constraints**: Automatic date calculation

#### FR-6.5 View Weekly Meals
- **Description**: Users shall be able to see this week's meals
- **Inputs**: None (system date used)
- **Processing**: Query meals for current week
- **Outputs**: List of this week's meals
- **Constraints**: Automatic week calculation

### 3.7 Shopping List Generation (FR-7)

#### FR-7.1 Generate Shopping List
- **Description**: System shall generate shopping lists from meal plans
- **Inputs**: Meal plan ID
- **Processing**: 
  - Collect all recipes from meal plan
  - Extract ingredients with quantities
  - Scale quantities by servings
  - Aggregate by ingredient and unit
- **Outputs**: Aggregated shopping list
- **Constraints**: Must handle unit conversions

#### FR-7.2 Generate Combined Shopping List
- **Description**: System shall generate shopping lists from multiple meal plans
- **Inputs**: Multiple meal plan IDs
- **Processing**: Aggregate ingredients from all plans
- **Outputs**: Combined shopping list
- **Constraints**: Handles overlapping ingredients

#### FR-7.3 Export Shopping List as CSV
- **Description**: Users shall be able to export shopping lists
- **Inputs**: Meal plan ID
- **Processing**: Format shopping list as CSV
- **Outputs**: CSV file download
- **Constraints**: Includes ingredient name, quantity, unit

#### FR-7.4 Export Combined Shopping List as CSV
- **Description**: Users shall be able to export combined shopping lists
- **Inputs**: Multiple meal plan IDs
- **Processing**: Format combined list as CSV
- **Outputs**: CSV file download
- **Constraints**: Properly formatted for spreadsheet applications

---

## 4. Non-Functional Requirements

### 4.1 Performance (NFR-1)
- **Response Time**: API endpoints shall respond within 2 seconds for 95% of requests
- **Throughput**: System shall handle at least 100 concurrent users
- **Database Queries**: Optimized queries with proper indexing
- **Caching**: Implement caching for frequently accessed data

### 4.2 Scalability (NFR-2)
- **Horizontal Scaling**: Application designed to run on multiple servers
- **Database Scaling**: PostgreSQL replication support
- **Load Balancing**: Support for load balancer deployment
- **Stateless Design**: API designed for horizontal scaling

### 4.3 Reliability (NFR-3)
- **Availability**: 99.5% uptime target
- **Error Handling**: Graceful error handling with meaningful messages
- **Data Backup**: Daily automated backups
- **Recovery**: Recovery time objective (RTO) of 1 hour

### 4.4 Security (NFR-4)
- **Authentication**: Token-based authentication for API
- **Authorization**: Role-based access control
- **Data Encryption**: HTTPS for all communications
- **Password Security**: Bcrypt hashing for passwords
- **SQL Injection Prevention**: Parameterized queries
- **CSRF Protection**: CSRF tokens for state-changing operations
- **Rate Limiting**: API rate limiting to prevent abuse

### 4.5 Usability (NFR-5)
- **User Interface**: Intuitive and responsive design
- **Documentation**: Comprehensive API documentation
- **Error Messages**: Clear and actionable error messages
- **Accessibility**: WCAG 2.1 AA compliance

### 4.6 Maintainability (NFR-6)
- **Code Quality**: Follow PEP 8 style guidelines
- **Documentation**: Inline code comments and docstrings
- **Testing**: Unit and integration test coverage ≥80%
- **Version Control**: Git-based version control

### 4.7 Compatibility (NFR-7)
- **Browser Support**: Chrome, Firefox, Safari, Edge (latest versions)
- **API Versioning**: Support for API versioning
- **Database**: PostgreSQL 12+
- **Python**: Python 3.9+

---

## 5. System Architecture

### 5.1 Architecture Overview
\`\`\`
┌─────────────────────────────────────────────────────┐
│                   Client Layer                       │
│  (Web Browser / Mobile App / Third-party API)       │
└────────────────────┬────────────────────────────────┘
                     │ HTTP/HTTPS
┌────────────────────▼────────────────────────────────┐
│              API Layer (DRF)                         │
│  ├─ Authentication Endpoints                        │
│  ├─ Recipe Endpoints                                │
│  ├─ Meal Plan Endpoints                             │
│  ├─ Shopping List Endpoints                         │
│  └─ Tag/Ingredient Endpoints                        │
└────────────────────┬────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────┐
│           Business Logic Layer                       │
│  ├─ Serializers (Data Validation)                   │
│  ├─ ViewSets (Request Handling)                     │
│  ├─ Filters (Search & Filtering)                    │
│  └─ Utils (Shopping List Generation)                │
└────────────────────┬────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────┐
│            Data Access Layer                         │
│  ├─ Django ORM                                      │
│  ├─ Models (User, Recipe, MealPlan, etc.)          │
│  └─ Database Queries                                │
└────────────────────┬────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────┐
│         Database Layer (PostgreSQL)                  │
│  ├─ User Tables                                     │
│  ├─ Recipe Tables                                   │
│  ├─ Meal Plan Tables                                │
│  └─ Ingredient Tables                               │
└─────────────────────────────────────────────────────┘
\`\`\`

### 5.2 Technology Stack
- **Framework**: Django 4.2.7
- **API Framework**: Django REST Framework
- **Database**: PostgreSQL 12+
- **Authentication**: Django Auth + DRF Tokens
- **Containerization**: Docker & Docker Compose
- **Web Server**: Gunicorn (production)
- **Reverse Proxy**: Nginx (production)

---

## 6. Data Requirements

### 6.1 Data Models

#### User Model (Django Built-in)
\`\`\`
- id (Primary Key)
- username (Unique)
- email (Unique)
- password (Hashed)
- first_name
- last_name
- is_active
- is_staff
- date_joined
- last_login
\`\`\`

#### Tag Model
\`\`\`
- id (Primary Key)
- name (String, 100 chars)
- user_id (Foreign Key → User)
- created_at (DateTime)
\`\`\`

#### Ingredient Model
\`\`\`
- id (Primary Key)
- name (String, 200 chars, Unique)
- created_at (DateTime)
\`\`\`

#### Recipe Model
\`\`\`
- id (Primary Key)
- user_id (Foreign Key → User)
- title (String, 200 chars)
- description (Text)
- instructions (Text)
- servings (Integer)
- cook_time_minutes (Integer)
- created_at (DateTime)
- updated_at (DateTime)
- tags (Many-to-Many → Tag)
\`\`\`

#### RecipeIngredient Model
\`\`\`
- id (Primary Key)
- recipe_id (Foreign Key → Recipe)
- ingredient_id (Foreign Key → Ingredient)
- quantity (Decimal)
- unit (String, 50 chars)
- note (String, 200 chars, Optional)
\`\`\`

#### MealPlan Model
\`\`\`
- id (Primary Key)
- user_id (Foreign Key → User)
- name (String, 200 chars)
- start_date (Date)
- end_date (Date)
- created_at (DateTime)
- updated_at (DateTime)
\`\`\`

#### Meal Model
\`\`\`
- id (Primary Key)
- meal_plan_id (Foreign Key → MealPlan)
- recipe_id (Foreign Key → Recipe)
- date (Date)
- meal_type (Choice: breakfast, lunch, dinner, snack)
- servings (Integer)
\`\`\`

### 6.2 Data Validation Rules
- Recipe title: Required, max 200 characters
- Ingredient quantity: Positive decimal number
- Meal date: Must be within meal plan date range
- User email: Valid email format, unique
- Password: Minimum 8 characters, complexity requirements

### 6.3 Data Retention
- User data: Retained until account deletion
- Recipes: Retained until user deletion
- Meal plans: Retained until user deletion
- Audit logs: Retained for 90 days

---

## 7. API Specifications

### 7.1 Authentication API

#### POST /api/auth/register/
Register a new user account
\`\`\`
Request:
{
  "username": "string",
  "email": "string",
  "password": "string",
  "password_confirm": "string"
}

Response (201):
{
  "id": "integer",
  "username": "string",
  "email": "string",
  "token": "string"
}
\`\`\`

#### POST /api/auth/login/
Authenticate user and receive token
\`\`\`
Request:
{
  "username": "string",
  "password": "string"
}

Response (200):
{
  "token": "string",
  "user": {
    "id": "integer",
    "username": "string",
    "email": "string"
  }
}
\`\`\`

#### POST /api/auth/logout/
Invalidate user token
\`\`\`
Request: (Requires Authorization header)

Response (200):
{
  "message": "Successfully logged out"
}
\`\`\`

### 7.2 Recipe API

#### GET /api/recipes/
List user's recipes with pagination and filtering
\`\`\`
Query Parameters:
- search: string (search in title/description)
- tags: string (comma-separated tag names)
- page: integer (default: 1)
- page_size: integer (default: 20)

Response (200):
{
  "count": "integer",
  "next": "string or null",
  "previous": "string or null",
  "results": [
    {
      "id": "integer",
      "title": "string",
      "description": "string",
      "servings": "integer",
      "cook_time_minutes": "integer",
      "ingredients": [
        {
          "ingredient": "string",
          "quantity": "decimal",
          "unit": "string",
          "note": "string"
        }
      ],
      "tags": ["string"],
      "created_at": "datetime",
      "updated_at": "datetime"
    }
  ]
}
\`\`\`

#### POST /api/recipes/
Create a new recipe
\`\`\`
Request:
{
  "title": "string",
  "description": "string",
  "instructions": "string",
  "servings": "integer",
  "cook_time_minutes": "integer",
  "tags": ["string"],
  "ingredients_data": [
    {
      "ingredient_name": "string",
      "quantity": "decimal",
      "unit": "string",
      "note": "string"
    }
  ]
}

Response (201):
{
  "id": "integer",
  "title": "string",
  ... (full recipe object)
}
\`\`\`

### 7.3 Meal Plan API

#### GET /api/meal-plans/
List user's meal plans
\`\`\`
Query Parameters:
- start_date: date (filter by start date)
- end_date: date (filter by end date)
- page: integer

Response (200):
{
  "count": "integer",
  "results": [
    {
      "id": "integer",
      "name": "string",
      "start_date": "date",
      "end_date": "date",
      "meals": [
        {
          "id": "integer",
          "recipe": "integer",
          "date": "date",
          "meal_type": "string",
          "servings": "integer"
        }
      ],
      "created_at": "datetime"
    }
  ]
}
\`\`\`

#### POST /api/meal-plans/
Create a new meal plan
\`\`\`
Request:
{
  "name": "string",
  "start_date": "date",
  "end_date": "date",
  "meals_data": [
    {
      "recipe": "integer",
      "date": "date",
      "meal_type": "string",
      "servings": "integer"
    }
  ]
}

Response (201):
{
  "id": "integer",
  ... (full meal plan object)
}
\`\`\`

### 7.4 Shopping List API

#### GET /api/meal-plans/{id}/shopping_list/
Generate shopping list for a meal plan
\`\`\`
Response (200):
{
  "meal_plan_id": "integer",
  "meal_plan_name": "string",
  "shopping_list": [
    {
      "ingredient": "string",
      "quantity": "decimal",
      "unit": "string",
      "notes": ["string"]
    }
  ]
}
\`\`\`

#### GET /api/meal-plans/{id}/shopping_list_csv/
Download shopping list as CSV
\`\`\`
Response (200):
Content-Type: text/csv
Content-Disposition: attachment; filename="shopping_list.csv"

Ingredient,Quantity,Unit,Notes
Eggs,12,pieces,
Butter,2,tbsp,
...
\`\`\`

---

## 8. Constraints and Assumptions

### 8.1 Constraints
- **Technical**: Requires PostgreSQL database
- **Deployment**: Docker containerization required
- **Browser**: Modern browser with JavaScript support
- **Network**: Internet connectivity required
- **Performance**: Response time may vary based on database size

### 8.2 Assumptions
- Users have valid email addresses
- Users will use strong passwords
- Database backups are performed externally
- System clock is synchronized across servers
- Users have basic computer literacy
- Ingredients are in English language

### 8.3 Dependencies
- Django 4.2.7+
- Django REST Framework 3.14+
- PostgreSQL 12+
- Python 3.9+
- Docker & Docker Compose

---

## 9. Future Enhancements

### 9.1 Phase 2 Features
- **Nutritional Information**: Track calories, macros, and micronutrients
- **Dietary Restrictions**: Support for allergies and dietary preferences
- **Recipe Ratings**: User ratings and reviews
- **Social Features**: Share recipes with other users
- **Mobile App**: Native iOS and Android applications

### 9.2 Phase 3 Features
- **AI Recommendations**: Machine learning-based recipe suggestions
- **Grocery Store Integration**: Price comparison and online ordering
- **Meal Prep Guides**: Step-by-step preparation instructions
- **Nutrition Planning**: Meal plan optimization for health goals
- **Multi-language Support**: Internationalization

### 9.3 Phase 4 Features
- **Voice Commands**: Voice-activated recipe search and meal planning
- **AR Features**: Augmented reality cooking instructions
- **IoT Integration**: Smart kitchen device integration
- **Blockchain**: Decentralized recipe sharing and verification

---

## 10. Glossary

| Term | Definition |
|------|-----------|
| API | Application Programming Interface |
| CRUD | Create, Read, Update, Delete operations |
| CSV | Comma-Separated Values file format |
| DRF | Django REST Framework |
| JWT | JSON Web Token |
| ORM | Object-Relational Mapping |
| REST | Representational State Transfer |
| Token | Authentication credential for API access |
| Serializer | DRF component for data validation and transformation |
| ViewSet | DRF component for handling API endpoints |

---

## 11. Approval and Sign-off

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Project Manager | | | |
| Technical Lead | | | |
| Product Owner | | | |
| QA Lead | | | |

---

**Document End**
