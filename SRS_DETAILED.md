# Software Requirements Specification (SRS)
## MealPlanner Django Web Application

**Document Version:** 2.0 (University Edition)  
**Date:** January 15, 2025  
**Project Name:** MealPlanner  
**Project Type:** Web Application (Backend API + Web Interface)  
**Institution:** [Your University Name]  
**Course:** [Course Code and Name]  
**Instructor:** [Instructor Name]  
**Submitted By:** [Your Name]  
**Student ID:** [Your ID]

---

## Executive Summary

The MealPlanner application is a comprehensive web-based meal planning and recipe management system designed to streamline the process of meal preparation, recipe organization, and grocery shopping. This document provides a complete specification of functional and non-functional requirements, system architecture, data models, and API specifications for the development and deployment of the MealPlanner system.

The application addresses the need for an integrated solution that allows users to efficiently manage recipes, plan weekly meals, and automatically generate shopping lists. By normalizing ingredient data and providing intelligent aggregation algorithms, the system reduces redundancy and improves user experience.

---

## 1. Introduction

### 1.1 Purpose and Scope

#### 1.1.1 Purpose
This Software Requirements Specification (SRS) document serves as a comprehensive blueprint for the design, development, implementation, and testing of the MealPlanner Django application. The document is intended for:
- **Software Developers**: Understanding implementation requirements and technical specifications
- **Quality Assurance Engineers**: Defining test cases and acceptance criteria
- **Project Managers**: Tracking scope, timeline, and resource allocation
- **Stakeholders**: Understanding system capabilities and limitations
- **Academic Evaluators**: Assessing project completeness and technical depth

#### 1.1.2 Scope
The MealPlanner application encompasses the following functional areas:

**In Scope:**
- User authentication and account management
- Recipe creation, modification, and deletion with ingredient management
- Weekly meal planning with date-based scheduling
- Automated shopping list generation with quantity aggregation
- Advanced search and filtering capabilities
- Data export functionality (CSV format)
- RESTful API for programmatic access
- Web-based user interface
- Administrative dashboard

**Out of Scope:**
- Mobile native applications (Phase 2)
- Nutritional analysis and tracking
- Social networking features
- Payment processing and e-commerce
- Third-party grocery store integration
- Voice-activated features
- Artificial intelligence recommendations

### 1.2 Document Organization

This SRS document is organized into the following major sections:

1. **Introduction** - Purpose, scope, and document overview
2. **Overall Description** - Product perspective and user characteristics
3. **Functional Requirements** - Detailed specification of system features
4. **Non-Functional Requirements** - Performance, security, and quality attributes
5. **System Architecture** - Technical design and component relationships
6. **Data Requirements** - Database models and data validation rules
7. **API Specifications** - RESTful API endpoint documentation
8. **Use Cases and Scenarios** - Real-world usage examples
9. **Constraints and Assumptions** - System limitations and dependencies
10. **Risk Analysis** - Potential risks and mitigation strategies
11. **Testing Requirements** - Quality assurance and validation approach
12. **Future Enhancements** - Planned features for subsequent phases
13. **Glossary** - Technical terminology and definitions
14. **References** - External documentation and standards

### 1.3 Definitions and Acronyms

| Acronym | Definition |
|---------|-----------|
| API | Application Programming Interface |
| CRUD | Create, Read, Update, Delete |
| CSV | Comma-Separated Values |
| DRF | Django REST Framework |
| HTTP | HyperText Transfer Protocol |
| HTTPS | HTTP Secure |
| JSON | JavaScript Object Notation |
| ORM | Object-Relational Mapping |
| REST | Representational State Transfer |
| SRS | Software Requirements Specification |
| UI | User Interface |
| UX | User Experience |
| WCAG | Web Content Accessibility Guidelines |

---

## 2. Overall Description

### 2.1 Product Perspective

#### 2.1.1 System Context
The MealPlanner application is a standalone web-based system that operates independently but can be integrated with external services. The system architecture follows a client-server model with the following components:

- **Frontend Client**: Web browser-based interface for user interaction
- **Backend Server**: Django application providing business logic and data management
- **Database Server**: PostgreSQL database for persistent data storage
- **API Layer**: RESTful API for programmatic access and third-party integration

#### 2.1.2 System Interfaces
The application interfaces with:
- **Web Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **PostgreSQL Database**: Version 12 or higher
- **Operating System**: Linux-based servers (via Docker containers)
- **External Services**: Email service for notifications (future enhancement)

#### 2.1.3 User Interfaces
- **Web Application**: Responsive HTML/CSS/JavaScript interface
- **REST API**: JSON-based API for programmatic access
- **Admin Dashboard**: Django admin interface for system administration

### 2.2 Product Features Overview

#### 2.2.1 Core Features
1. **User Management**
   - Secure user registration and authentication
   - Profile management and account settings
   - Token-based API authentication

2. **Recipe Management**
   - Create, read, update, delete recipes
   - Ingredient management with normalized database
   - Tag-based recipe organization
   - Advanced search and filtering

3. **Meal Planning**
   - Create weekly meal plans
   - Schedule recipes for specific dates and meal types
   - Calendar view of meal plans
   - Quick access to current week's meals

4. **Shopping List Generation**
   - Automatic ingredient aggregation
   - Quantity scaling based on servings
   - Unit conversion and normalization
   - CSV export functionality

5. **Data Management**
   - User data isolation and privacy
   - Audit logging for administrative purposes
   - Data backup and recovery capabilities

### 2.3 User Classes and Characteristics

#### 2.3.1 End Users (Primary Users)
**Profile:**
- Individuals aged 18-65 with varying technical proficiency
- Interested in meal planning and recipe organization
- May use the application on desktop or mobile browsers

**Characteristics:**
- Basic to intermediate computer literacy
- Desire for convenience in meal planning
- Need for organized recipe storage
- Interest in efficient grocery shopping

**Responsibilities:**
- Create and maintain personal recipe collection
- Plan weekly meals
- Generate and manage shopping lists
- Provide feedback on system usability

**Frequency of Use:**
- Weekly meal planning (1-2 times per week)
- Recipe browsing (2-3 times per week)
- Shopping list generation (1 time per week)

#### 2.3.2 System Administrators
**Profile:**
- Technical professionals responsible for system maintenance
- May have database and server administration experience
- Responsible for system monitoring and updates

**Characteristics:**
- Advanced technical knowledge
- Understanding of database management
- Familiarity with Linux and Docker
- Ability to troubleshoot technical issues

**Responsibilities:**
- User account management
- System monitoring and performance optimization
- Database backup and recovery
- Security updates and patches
- System troubleshooting

**Frequency of Use:**
- Daily monitoring
- Weekly maintenance tasks
- As-needed troubleshooting

#### 2.3.3 API Consumers (Secondary Users)
**Profile:**
- Third-party developers integrating with MealPlanner
- Mobile app developers
- Integration service providers

**Characteristics:**
- Advanced technical knowledge
- Familiarity with REST APIs
- Understanding of authentication mechanisms
- Ability to implement API integration

**Responsibilities:**
- Implement API calls according to specifications
- Handle authentication and error responses
- Maintain API integration in their applications
- Report API issues and bugs

#### 2.3.4 Stakeholders
- Project sponsors and decision makers
- Academic instructors and evaluators
- End users and user representatives
- Development team members

### 2.4 Operating Environment

#### 2.4.1 Hardware Requirements

**Minimum Server Requirements:**
- CPU: 2 cores (2.0 GHz or higher)
- RAM: 2 GB minimum, 4 GB recommended
- Storage: 20 GB minimum for application and data
- Network: 100 Mbps internet connection

**Client Requirements:**
- Any modern computer with internet connectivity
- Minimum 512 MB RAM
- Display resolution: 1024x768 or higher

#### 2.4.2 Software Requirements

**Server-side:**
- Operating System: Linux (Ubuntu 20.04 LTS or equivalent)
- Python: 3.9 or higher
- Django: 4.2.7 or higher
- PostgreSQL: 12 or higher
- Docker: 20.10 or higher
- Docker Compose: 1.29 or higher

**Client-side:**
- Web Browsers:
  - Chrome 90+
  - Firefox 88+
  - Safari 14+
  - Edge 90+
- JavaScript: ES6 support required
- Cookies: Must be enabled

#### 2.4.3 Network Requirements
- Internet connectivity required for all operations
- HTTPS/TLS 1.2 or higher for secure communication
- Firewall rules allowing HTTP/HTTPS traffic
- DNS resolution capability

### 2.5 Design and Implementation Constraints

#### 2.5.1 Technical Constraints
- **Framework**: Must use Django 4.2.7 or compatible version
- **API Framework**: Must use Django REST Framework
- **Database**: PostgreSQL required (no SQLite in production)
- **Authentication**: Token-based authentication for API
- **Containerization**: Docker containerization required for deployment
- **Language**: Python 3.9+ for backend, JavaScript for frontend

#### 2.5.2 Business Constraints
- **Timeline**: Project must be completed within academic semester
- **Budget**: Limited to open-source and free tools
- **Team Size**: Single developer or small team
- **Support**: Community-based support only

#### 2.5.3 Regulatory Constraints
- **Data Privacy**: GDPR compliance for user data
- **Accessibility**: WCAG 2.1 AA compliance for web interface
- **Security**: OWASP Top 10 vulnerability prevention

---

## 3. Functional Requirements

### 3.1 User Authentication and Management (FR-1)

#### FR-1.1 User Registration
**Requirement ID:** FR-1.1  
**Priority:** High  
**Status:** Mandatory

**Description:**
Users shall be able to create new accounts by providing required information. The system shall validate all inputs, enforce password security requirements, and create a user record in the database.

**Functional Specification:**
- **Inputs:**
  - Username (3-30 characters, alphanumeric and underscores only)
  - Email address (valid email format)
  - Password (minimum 8 characters, must include uppercase, lowercase, number, special character)
  - Password confirmation (must match password field)

- **Processing:**
  - Validate username uniqueness in database
  - Validate email format and uniqueness
  - Validate password complexity requirements
  - Hash password using bcrypt algorithm
  - Create user record in database
  - Generate authentication token
  - Send confirmation email (future enhancement)

- **Outputs:**
  - Success: User ID, authentication token, confirmation message
  - Failure: Specific error message indicating validation failure

- **Constraints:**
  - Username must be unique across system
  - Email must be unique across system
  - Password must meet complexity requirements
  - Registration must be rate-limited to prevent abuse

- **Error Handling:**
  - Username already exists: Return 400 Bad Request
  - Invalid email format: Return 400 Bad Request
  - Weak password: Return 400 Bad Request with specific requirements
  - Database error: Return 500 Internal Server Error

**API Endpoint:**
\`\`\`
POST /api/auth/register/
Content-Type: application/json

Request Body:
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "password_confirm": "SecurePass123!"
}

Response (201 Created):
{
  "id": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "token": "abc123def456...",
  "created_at": "2025-01-15T10:30:00Z"
}
\`\`\`

#### FR-1.2 User Login
**Requirement ID:** FR-1.2  
**Priority:** High  
**Status:** Mandatory

**Description:**
Users shall be able to authenticate with their credentials and receive an authentication token for API access.

**Functional Specification:**
- **Inputs:**
  - Username or email
  - Password

- **Processing:**
  - Query database for user by username or email
  - Verify password using bcrypt comparison
  - Generate or retrieve authentication token
  - Update last login timestamp
  - Log authentication attempt

- **Outputs:**
  - Success: Authentication token, user information
  - Failure: Authentication error message

- **Constraints:**
  - Failed login attempts should be logged
  - Account lockout after 5 failed attempts (future enhancement)
  - Token expiration after 30 days of inactivity

**API Endpoint:**
\`\`\`
POST /api/auth/login/
Content-Type: application/json

Request Body:
{
  "username": "john_doe",
  "password": "SecurePass123!"
}

Response (200 OK):
{
  "token": "abc123def456...",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com"
  }
}
\`\`\`

#### FR-1.3 User Logout
**Requirement ID:** FR-1.3  
**Priority:** Medium  
**Status:** Mandatory

**Description:**
Users shall be able to invalidate their authentication token and end their session.

**Functional Specification:**
- **Inputs:**
  - Authentication token (from Authorization header)

- **Processing:**
  - Validate token
  - Invalidate token in database
  - Log logout event
  - Clear session data

- **Outputs:**
  - Success: Confirmation message
  - Failure: Error message

**API Endpoint:**
\`\`\`
POST /api/auth/logout/
Authorization: Token abc123def456...

Response (200 OK):
{
  "message": "Successfully logged out"
}
\`\`\`

#### FR-1.4 User Profile Management
**Requirement ID:** FR-1.4  
**Priority:** Medium  
**Status:** Mandatory

**Description:**
Users shall be able to view and update their profile information.

**Functional Specification:**
- **Inputs:**
  - User ID (from authentication token)
  - Optional: Email, first name, last name, preferences

- **Processing:**
  - Retrieve user record from database
  - Validate input data
  - Update user record
  - Log profile changes

- **Outputs:**
  - Success: Updated user information
  - Failure: Error message

**API Endpoints:**
\`\`\`
GET /api/auth/profile/
Authorization: Token abc123def456...

Response (200 OK):
{
  "id": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "first_name": "John",
  "last_name": "Doe",
  "date_joined": "2025-01-15T10:30:00Z"
}

PUT /api/auth/profile/
Authorization: Token abc123def456...
Content-Type: application/json

Request Body:
{
  "email": "newemail@example.com",
  "first_name": "Jonathan"
}

Response (200 OK):
{
  "id": 1,
  "username": "john_doe",
  "email": "newemail@example.com",
  "first_name": "Jonathan",
  "last_name": "Doe"
}
\`\`\`

### 3.2 Recipe Management (FR-2)

#### FR-2.1 Create Recipe
**Requirement ID:** FR-2.1  
**Priority:** High  
**Status:** Mandatory

**Description:**
Users shall be able to create new recipes with detailed information including ingredients, instructions, and metadata.

**Functional Specification:**
- **Inputs:**
  - Title (required, 1-200 characters)
  - Description (optional, up to 1000 characters)
  - Instructions (required, detailed cooking steps)
  - Servings (required, positive integer)
  - Cook time in minutes (required, positive integer)
  - Ingredients list with quantities and units
  - Tags (optional, user-defined categories)

- **Processing:**
  - Validate all required fields
  - Check ingredient existence, create if necessary
  - Create recipe record
  - Link ingredients to recipe with quantities
  - Associate tags with recipe
  - Generate recipe ID
  - Log recipe creation

- **Outputs:**
  - Success: Recipe ID, complete recipe object
  - Failure: Validation error messages

- **Constraints:**
  - Title is required and must be unique per user
  - At least one ingredient must be specified
  - Cook time must be positive integer
  - Servings must be positive integer

**API Endpoint:**
\`\`\`
POST /api/recipes/
Authorization: Token abc123def456...
Content-Type: application/json

Request Body:
{
  "title": "Spaghetti Carbonara",
  "description": "Classic Italian pasta dish",
  "instructions": "1. Boil pasta...\n2. Cook bacon...",
  "servings": 4,
  "cook_time_minutes": 20,
  "tags": ["Italian", "Pasta", "Quick"],
  "ingredients_data": [
    {
      "ingredient_name": "Spaghetti",
      "quantity": 400,
      "unit": "grams",
      "note": "Dry pasta"
    },
    {
      "ingredient_name": "Eggs",
      "quantity": 3,
      "unit": "pieces",
      "note": "Large eggs"
    }
  ]
}

Response (201 Created):
{
  "id": 1,
  "title": "Spaghetti Carbonara",
  "description": "Classic Italian pasta dish",
  "instructions": "1. Boil pasta...\n2. Cook bacon...",
  "servings": 4,
  "cook_time_minutes": 20,
  "tags": ["Italian", "Pasta", "Quick"],
  "ingredients": [
    {
      "ingredient": "Spaghetti",
      "quantity": 400,
      "unit": "grams",
      "note": "Dry pasta"
    },
    {
      "ingredient": "Eggs",
      "quantity": 3,
      "unit": "pieces",
      "note": "Large eggs"
    }
  ],
  "created_at": "2025-01-15T10:30:00Z",
  "updated_at": "2025-01-15T10:30:00Z"
}
\`\`\`

#### FR-2.2 Read Recipe
**Requirement ID:** FR-2.2  
**Priority:** High  
**Status:** Mandatory

**Description:**
Users shall be able to retrieve detailed information about a specific recipe.

**Functional Specification:**
- **Inputs:**
  - Recipe ID

- **Processing:**
  - Query database for recipe
  - Verify user ownership
  - Retrieve associated ingredients
  - Retrieve associated tags
  - Format response

- **Outputs:**
  - Success: Complete recipe object with all details
  - Failure: 404 Not Found or 403 Forbidden

**API Endpoint:**
\`\`\`
GET /api/recipes/{id}/
Authorization: Token abc123def456...

Response (200 OK):
{
  "id": 1,
  "title": "Spaghetti Carbonara",
  "description": "Classic Italian pasta dish",
  "instructions": "1. Boil pasta...\n2. Cook bacon...",
  "servings": 4,
  "cook_time_minutes": 20,
  "tags": ["Italian", "Pasta", "Quick"],
  "ingredients": [...],
  "created_at": "2025-01-15T10:30:00Z",
  "updated_at": "2025-01-15T10:30:00Z"
}
\`\`\`

#### FR-2.3 Update Recipe
**Requirement ID:** FR-2.3  
**Priority:** High  
**Status:** Mandatory

**Description:**
Users shall be able to modify existing recipes.

**Functional Specification:**
- **Inputs:**
  - Recipe ID
  - Updated fields (any recipe attribute)

- **Processing:**
  - Verify recipe ownership
  - Validate input data
  - Update recipe record
  - Update ingredients if modified
  - Update tags if modified
  - Log modification

- **Outputs:**
  - Success: Updated recipe object
  - Failure: Error message

**API Endpoint:**
\`\`\`
PUT /api/recipes/{id}/
Authorization: Token abc123def456...
Content-Type: application/json

Request Body:
{
  "title": "Spaghetti Carbonara (Updated)",
  "cook_time_minutes": 25
}

Response (200 OK):
{
  "id": 1,
  "title": "Spaghetti Carbonara (Updated)",
  "cook_time_minutes": 25,
  ...
}
\`\`\`

#### FR-2.4 Delete Recipe
**Requirement ID:** FR-2.4  
**Priority:** High  
**Status:** Mandatory

**Description:**
Users shall be able to permanently delete recipes.

**Functional Specification:**
- **Inputs:**
  - Recipe ID

- **Processing:**
  - Verify recipe ownership
  - Delete recipe record
  - Delete associated recipe-ingredient relationships
  - Log deletion
  - Handle cascading deletes

- **Outputs:**
  - Success: Confirmation message
  - Failure: Error message

**API Endpoint:**
\`\`\`
DELETE /api/recipes/{id}/
Authorization: Token abc123def456...

Response (204 No Content):
(Empty response body)
\`\`\`

#### FR-2.5 List Recipes
**Requirement ID:** FR-2.5  
**Priority:** High  
**Status:** Mandatory

**Description:**
Users shall be able to retrieve a paginated list of their recipes.

**Functional Specification:**
- **Inputs:**
  - Page number (optional, default: 1)
  - Page size (optional, default: 20, max: 100)
  - Search query (optional)
  - Tag filters (optional)

- **Processing:**
  - Query user's recipes
  - Apply filters and search
  - Sort by creation date (newest first)
  - Paginate results
  - Format response

- **Outputs:**
  - Success: Paginated list of recipes
  - Failure: Error message

**API Endpoint:**
\`\`\`
GET /api/recipes/?page=1&page_size=20&search=pasta&tags=Italian
Authorization: Token abc123def456...

Response (200 OK):
{
  "count": 5,
  "next": "http://localhost:8000/api/recipes/?page=2",
  "previous": null,
  "results": [
    {
      "id": 1,
      "title": "Spaghetti Carbonara",
      ...
    }
  ]
}
\`\`\`

#### FR-2.6 Search Recipes
**Requirement ID:** FR-2.6  
**Priority:** Medium  
**Status:** Mandatory

**Description:**
Users shall be able to search recipes by name, description, and ingredients.

**Functional Specification:**
- **Inputs:**
  - Search query (string, minimum 2 characters)

- **Processing:**
  - Perform full-text search on recipe titles and descriptions
  - Search ingredient names
  - Case-insensitive matching
  - Return matching recipes

- **Outputs:**
  - Success: List of matching recipes
  - Failure: Empty list if no matches

**API Endpoint:**
\`\`\`
GET /api/recipes/?search=carbonara
Authorization: Token abc123def456...

Response (200 OK):
{
  "count": 1,
  "results": [
    {
      "id": 1,
      "title": "Spaghetti Carbonara",
      ...
    }
  ]
}
\`\`\`

#### FR-2.7 Filter by Tags
**Requirement ID:** FR-2.7  
**Priority:** Medium  
**Status:** Mandatory

**Description:**
Users shall be able to filter recipes by one or more tags.

**Functional Specification:**
- **Inputs:**
  - Tag name(s) (comma-separated)

- **Processing:**
  - Query recipes with specified tags
  - Support multiple tag filtering (AND logic)
  - Return matching recipes

- **Outputs:**
  - Success: List of recipes with all specified tags
  - Failure: Empty list if no matches

**API Endpoint:**
\`\`\`
GET /api/recipes/?tags=Italian,Pasta
Authorization: Token abc123def456...

Response (200 OK):
{
  "count": 2,
  "results": [...]
}
\`\`\`

#### FR-2.8 Quick Recipes Filter
**Requirement ID:** FR-2.8  
**Priority:** Low  
**Status:** Optional

**Description:**
Users shall be able to filter recipes with preparation time of 30 minutes or less.

**Functional Specification:**
- **Inputs:**
  - None (predefined filter)

- **Processing:**
  - Query recipes with cook_time_minutes ≤ 30
  - Sort by cook time (ascending)
  - Return matching recipes

- **Outputs:**
  - Success: List of quick recipes
  - Failure: Empty list if no matches

**API Endpoint:**
\`\`\`
GET /api/recipes/quick/
Authorization: Token abc123def456...

Response (200 OK):
{
  "count": 3,
  "results": [...]
}
\`\`\`

### 3.3 Ingredient Management (FR-3)

#### FR-3.1 Global Ingredient Database
**Requirement ID:** FR-3.1  
**Priority:** High  
**Status:** Mandatory

**Description:**
The system shall maintain a normalized global ingredient database to prevent duplication and ensure data consistency.

**Functional Specification:**
- **Inputs:**
  - Ingredient name (when creating recipe)

- **Processing:**
  - Check if ingredient exists in database
  - If exists: Use existing ingredient
  - If not exists: Create new ingredient record
  - Link ingredient to recipe

- **Outputs:**
  - Success: Ingredient ID
  - Failure: Error message

- **Constraints:**
  - Ingredient names must be unique
  - Case-insensitive matching for duplicates
  - Automatic creation when adding to recipes

#### FR-3.2 View Ingredients
**Requirement ID:** FR-3.2  
**Priority:** Medium  
**Status:** Mandatory

**Description:**
Users shall be able to view the global ingredient database.

**Functional Specification:**
- **Inputs:**
  - Optional search query
  - Optional pagination parameters

- **Processing:**
  - Query ingredient database
  - Apply search filter if provided
  - Paginate results
  - Format response

- **Outputs:**
  - Success: List of ingredients
  - Failure: Error message

**API Endpoint:**
\`\`\`
GET /api/ingredients/?search=tomato&page=1
Authorization: Token abc123def456...

Response (200 OK):
{
  "count": 5,
  "results": [
    {
      "id": 1,
      "name": "Tomato",
      "created_at": "2025-01-15T10:30:00Z"
    }
  ]
}
\`\`\`

### 3.4 Tag Management (FR-4)

#### FR-4.1 Create Tag
**Requirement ID:** FR-4.1  
**Priority:** Medium  
**Status:** Mandatory

**Description:**
Users shall be able to create custom tags for organizing recipes.

**Functional Specification:**
- **Inputs:**
  - Tag name (1-50 characters)

- **Processing:**
  - Validate tag name
  - Check uniqueness per user
  - Create tag record
  - Associate with user

- **Outputs:**
  - Success: Tag ID, confirmation message
  - Failure: Error message

**API Endpoint:**
\`\`\`
POST /api/tags/
Authorization: Token abc123def456...
Content-Type: application/json

Request Body:
{
  "name": "Italian"
}

Response (201 Created):
{
  "id": 1,
  "name": "Italian",
  "created_at": "2025-01-15T10:30:00Z"
}
\`\`\`

#### FR-4.2 List Tags
**Requirement ID:** FR-4.2  
**Priority:** Medium  
**Status:** Mandatory

**Description:**
Users shall be able to view all their tags.

**Functional Specification:**
- **Inputs:**
  - Optional pagination parameters

- **Processing:**
  - Query user's tags
  - Sort alphabetically
  - Paginate results

- **Outputs:**
  - Success: List of tags
  - Failure: Error message

**API Endpoint:**
\`\`\`
GET /api/tags/
Authorization: Token abc123def456...

Response (200 OK):
{
  "count": 5,
  "results": [
    {
      "id": 1,
      "name": "Italian",
      "created_at": "2025-01-15T10:30:00Z"
    }
  ]
}
\`\`\`

#### FR-4.3 Update Tag
**Requirement ID:** FR-4.3  
**Priority:** Low  
**Status:** Optional

**Description:**
Users shall be able to modify tag names.

**Functional Specification:**
- **Inputs:**
  - Tag ID
  - New tag name

- **Processing:**
  - Verify tag ownership
  - Validate new name
  - Update tag record

- **Outputs:**
  - Success: Updated tag information
  - Failure: Error message

#### FR-4.4 Delete Tag
**Requirement ID:** FR-4.4  
**Priority:** Low  
**Status:** Optional

**Description:**
Users shall be able to remove tags.

**Functional Specification:**
- **Inputs:**
  - Tag ID

- **Processing:**
  - Verify tag ownership
  - Delete tag record
  - Update associated recipes

- **Outputs:**
  - Success: Confirmation message
  - Failure: Error message

### 3.5 Meal Planning (FR-5)

#### FR-5.1 Create Meal Plan
**Requirement ID:** FR-5.1  
**Priority:** High  
**Status:** Mandatory

**Description:**
Users shall be able to create weekly meal plans with specified date ranges.

**Functional Specification:**
- **Inputs:**
  - Plan name (1-200 characters)
  - Start date (YYYY-MM-DD format)
  - End date (YYYY-MM-DD format)
  - Optional: Initial meals list

- **Processing:**
  - Validate date range (end date > start date)
  - Create meal plan record
  - Associate with user
  - Add initial meals if provided
  - Generate meal plan ID

- **Outputs:**
  - Success: Meal plan ID, confirmation message
  - Failure: Validation error messages

**API Endpoint:**
\`\`\`
POST /api/meal-plans/
Authorization: Token abc123def456...
Content-Type: application/json

Request Body:
{
  "name": "Week of Jan 15-21",
  "start_date": "2025-01-15",
  "end_date": "2025-01-21"
}

Response (201 Created):
{
  "id": 1,
  "name": "Week of Jan 15-21",
  "start_date": "2025-01-15",
  "end_date": "2025-01-21",
  "meals": [],
  "created_at": "2025-01-15T10:30:00Z"
}
\`\`\`

#### FR-5.2 Read Meal Plan
**Requirement ID:** FR-5.2  
**Priority:** High  
**Status:** Mandatory

**Description:**
Users shall be able to retrieve detailed information about a specific meal plan.

**Functional Specification:**
- **Inputs:**
  - Meal plan ID

- **Processing:**
  - Query database for meal plan
  - Verify user ownership
  - Retrieve associated meals
  - Format response

- **Outputs:**
  - Success: Complete meal plan object
  - Failure: 404 Not Found or 403 Forbidden

**API Endpoint:**
\`\`\`
GET /api/meal-plans/{id}/
Authorization: Token abc123def456...

Response (200 OK):
{
  "id": 1,
  "name": "Week of Jan 15-21",
  "start_date": "2025-01-15",
  "end_date": "2025-01-21",
  "meals": [
    {
      "id": 1,
      "recipe": 1,
      "date": "2025-01-15",
      "meal_type": "breakfast",
      "servings": 2
    }
  ],
  "created_at": "2025-01-15T10:30:00Z"
}
\`\`\`

#### FR-5.3 Update Meal Plan
**Requirement ID:** FR-5.3  
**Priority:** Medium  
**Status:** Mandatory

**Description:**
Users shall be able to modify meal plan details.

**Functional Specification:**
- **Inputs:**
  - Meal plan ID
  - Updated fields (name, dates)

- **Processing:**
  - Verify meal plan ownership
  - Validate input data
  - Update meal plan record
  - Validate existing meals still within date range

- **Outputs:**
  - Success: Updated meal plan object
  - Failure: Error message

#### FR-5.4 Delete Meal Plan
**Requirement ID:** FR-5.4  
**Priority:** Medium  
**Status:** Mandatory

**Description:**
Users shall be able to permanently delete meal plans.

**Functional Specification:**
- **Inputs:**
  - Meal plan ID

- **Processing:**
  - Verify meal plan ownership
  - Delete meal plan record
  - Delete associated meals
  - Log deletion

- **Outputs:**
  - Success: Confirmation message
  - Failure: Error message

#### FR-5.5 List Meal Plans
**Requirement ID:** FR-5.5  
**Priority:** High  
**Status:** Mandatory

**Description:**
Users shall be able to retrieve a paginated list of their meal plans.

**Functional Specification:**
- **Inputs:**
  - Page number (optional)
  - Page size (optional)
  - Optional filters (date range)

- **Processing:**
  - Query user's meal plans
  - Apply filters if provided
  - Sort by start date (newest first)
  - Paginate results

- **Outputs:**
  - Success: Paginated list of meal plans
  - Failure: Error message

**API Endpoint:**
\`\`\`
GET /api/meal-plans/?page=1&page_size=10
Authorization: Token abc123def456...

Response (200 OK):
{
  "count": 5,
  "next": null,
  "previous": null,
  "results": [...]
}
\`\`\`

#### FR-5.6 Get Current Week Meal Plan
**Requirement ID:** FR-5.6  
**Priority:** Medium  
**Status:** Mandatory

**Description:**
Users shall be able to quickly access the meal plan for the current week.

**Functional Specification:**
- **Inputs:**
  - None (system date used)

- **Processing:**
  - Get current date from system
  - Calculate week start (Monday) and end (Sunday)
  - Query meal plans for current week
  - Return matching meal plan

- **Outputs:**
  - Success: Current week's meal plan
  - Failure: 404 Not Found if no plan exists

**API Endpoint:**
\`\`\`
GET /api/meal-plans/current/
Authorization: Token abc123def456...

Response (200 OK):
{
  "id": 1,
  "name": "Week of Jan 15-21",
  "start_date": "2025-01-15",
  "end_date": "2025-01-21",
  "meals": [...]
}
\`\`\`

#### FR-5.7 Calendar View
**Requirement ID:** FR-5.7  
**Priority:** Low  
**Status:** Optional

**Description:**
Users shall be able to view meal plan in calendar format organized by date and meal type.

**Functional Specification:**
- **Inputs:**
  - Meal plan ID

- **Processing:**
  - Retrieve meal plan and meals
  - Organize meals by date
  - Group by meal type (breakfast, lunch, dinner, snack)
  - Format for calendar display

- **Outputs:**
  - Success: Calendar-structured meal data
  - Failure: Error message

**API Endpoint:**
\`\`\`
GET /api/meal-plans/{id}/calendar/
Authorization: Token abc123def456...

Response (200 OK):
{
  "2025-01-15": {
    "breakfast": [...],
    "lunch": [...],
    "dinner": [...]
  },
  "2025-01-16": {...}
}
\`\`\`

### 3.6 Meal Management (FR-6)

#### FR-6.1 Add Meal to Plan
**Requirement ID:** FR-6.1  
**Priority:** High  
**Status:** Mandatory

**Description:**
Users shall be able to add recipes to meal plans for specific dates and meal types.

**Functional Specification:**
- **Inputs:**
  - Meal plan ID
  - Recipe ID
  - Date (YYYY-MM-DD format)
  - Meal type (breakfast, lunch, dinner, snack)
  - Servings (positive integer)

- **Processing:**
  - Verify meal plan ownership
  - Verify recipe ownership
  - Validate date within meal plan range
  - Create meal record
  - Link recipe to meal plan

- **Outputs:**
  - Success: Meal ID, confirmation message
  - Failure: Validation error messages

- **Constraints:**
  - Date must be within meal plan date range
  - Meal type must be valid
  - Servings must be positive

**API Endpoint:**
\`\`\`
POST /api/meals/
Authorization: Token abc123def456...
Content-Type: application/json

Request Body:
{
  "meal_plan": 1,
  "recipe": 1,
  "date": "2025-01-15",
  "meal_type": "breakfast",
  "servings": 2
}

Response (201 Created):
{
  "id": 1,
  "meal_plan": 1,
  "recipe": 1,
  "date": "2025-01-15",
  "meal_type": "breakfast",
  "servings": 2
}
\`\`\`

#### FR-6.2 Remove Meal from Plan
**Requirement ID:** FR-6.2  
**Priority:** High  
**Status:** Mandatory

**Description:**
Users shall be able to remove meals from meal plans.

**Functional Specification:**
- **Inputs:**
  - Meal ID

- **Processing:**
  - Verify meal plan ownership
  - Delete meal record
  - Log deletion

- **Outputs:**
  - Success: Confirmation message
  - Failure: Error message

**API Endpoint:**
\`\`\`
DELETE /api/meals/{id}/
Authorization: Token abc123def456...

Response (204 No Content):
(Empty response body)
\`\`\`

#### FR-6.3 Update Meal
**Requirement ID:** FR-6.3  
**Priority:** Medium  
**Status:** Mandatory

**Description:**
Users shall be able to modify meal details.

**Functional Specification:**
- **Inputs:**
  - Meal ID
  - Updated fields (date, meal type, servings)

- **Processing:**
  - Verify meal plan ownership
  - Validate date within meal plan range
  - Update meal record

- **Outputs:**
  - Success: Updated meal object
  - Failure: Error message

#### FR-6.4 View Today's Meals
**Requirement ID:** FR-6.4  
**Priority:** Medium  
**Status:** Mandatory

**Description:**
Users shall be able to see all meals scheduled for today.

**Functional Specification:**
- **Inputs:**
  - None (system date used)

- **Processing:**
  - Get current date from system
  - Query meals for current date
  - Include recipe details
  - Sort by meal type

- **Outputs:**
  - Success: List of today's meals
  - Failure: Empty list if no meals

**API Endpoint:**
\`\`\`
GET /api/meals/today/
Authorization: Token abc123def456...

Response (200 OK):
{
  "count": 3,
  "results": [
    {
      "id": 1,
      "meal_plan": 1,
      "recipe": {
        "id": 1,
        "title": "Spaghetti Carbonara",
        "ingredients": [...]
      },
      "date": "2025-01-15",
      "meal_type": "breakfast",
      "servings": 2
    }
  ]
}
\`\`\`

#### FR-6.5 View Weekly Meals
**Requirement ID:** FR-6.5  
**Priority:** Medium  
**Status:** Mandatory

**Description:**
Users shall be able to see all meals scheduled for the current week.

**Functional Specification:**
- **Inputs:**
  - None (system date used)

- **Processing:**
  - Get current date from system
  - Calculate week boundaries
  - Query meals for current week
  - Include recipe details
  - Sort by date and meal type

- **Outputs:**
  - Success: List of this week's meals
  - Failure: Empty list if no meals

### 3.7 Shopping List Generation (FR-7)

#### FR-7.1 Generate Shopping List
**Requirement ID:** FR-7.1  
**Priority:** High  
**Status:** Mandatory

**Description:**
The system shall automatically generate shopping lists by aggregating ingredients from meal plans.

**Functional Specification:**
- **Inputs:**
  - Meal plan ID

- **Processing:**
  1. Retrieve all meals in meal plan
  2. For each meal:
     - Get recipe ingredients
     - Scale quantities by meal servings
  3. Aggregate ingredients:
     - Group by ingredient and unit
     - Sum quantities
     - Collect notes
  4. Format shopping list
  5. Sort alphabetically

- **Outputs:**
  - Success: Aggregated shopping list with quantities
  - Failure: Error message

- **Algorithm Details:**
  \`\`\`
  shopping_list = {}
  for meal in meal_plan.meals:
    recipe = meal.recipe
    servings_multiplier = meal.servings / recipe.servings
    
    for ingredient in recipe.ingredients:
      key = (ingredient.name, ingredient.unit)
      scaled_quantity = ingredient.quantity * servings_multiplier
      
      if key in shopping_list:
        shopping_list[key]['quantity'] += scaled_quantity
        shopping_list[key]['notes'].append(ingredient.note)
      else:
        shopping_list[key] = {
          'quantity': scaled_quantity,
          'notes': [ingredient.note]
        }
  
  return shopping_list
  \`\`\`

**API Endpoint:**
\`\`\`
GET /api/meal-plans/{id}/shopping-list/
Authorization: Token abc123def456...

Response (200 OK):
{
  "meal_plan_id": 1,
  "meal_plan_name": "Week of Jan 15-21",
  "shopping_list": [
    {
      "ingredient": "Spaghetti",
      "quantity": 800,
      "unit": "grams",
      "notes": ["Dry pasta"]
    },
    {
      "ingredient": "Eggs",
      "quantity": 6,
      "unit": "pieces",
      "notes": ["Large eggs"]
    }
  ]
}
\`\`\`

#### FR-7.2 Generate Combined Shopping List
**Requirement ID:** FR-7.2  
**Priority:** Medium  
**Status:** Optional

**Description:**
The system shall generate shopping lists from multiple meal plans.

**Functional Specification:**
- **Inputs:**
  - Multiple meal plan IDs (comma-separated or array)

- **Processing:**
  - For each meal plan:
    - Generate shopping list
  - Aggregate all shopping lists
  - Combine quantities for duplicate ingredients
  - Format combined list

- **Outputs:**
  - Success: Combined shopping list
  - Failure: Error message

**API Endpoint:**
\`\`\`
POST /api/shopping-lists/multiple/
Authorization: Token abc123def456...
Content-Type: application/json

Request Body:
{
  "meal_plan_ids": [1, 2, 3]
}

Response (200 OK):
{
  "meal_plans": [1, 2, 3],
  "shopping_list": [...]
}
\`\`\`

#### FR-7.3 Export Shopping List as CSV
**Requirement ID:** FR-7.3  
**Priority:** High  
**Status:** Mandatory

**Description:**
Users shall be able to export shopping lists in CSV format for use in spreadsheet applications.

**Functional Specification:**
- **Inputs:**
  - Meal plan ID

- **Processing:**
  - Generate shopping list
  - Format as CSV with headers
  - Create downloadable file
  - Set appropriate HTTP headers

- **Outputs:**
  - Success: CSV file download
  - Failure: Error message

- **CSV Format:**
  \`\`\`
  Ingredient,Quantity,Unit,Notes
  Spaghetti,800,grams,Dry pasta
  Eggs,6,pieces,Large eggs
  Bacon,200,grams,
  \`\`\`

**API Endpoint:**
\`\`\`
GET /api/meal-plans/{id}/shopping-list-csv/
Authorization: Token abc123def456...

Response (200 OK):
Content-Type: text/csv
Content-Disposition: attachment; filename="shopping_list_2025-01-15.csv"

Ingredient,Quantity,Unit,Notes
Spaghetti,800,grams,Dry pasta
...
\`\`\`

#### FR-7.4 Export Combined Shopping List as CSV
**Requirement ID:** FR-7.4  
**Priority:** Medium  
**Status:** Optional

**Description:**
Users shall be able to export combined shopping lists from multiple meal plans as CSV.

**Functional Specification:**
- **Inputs:**
  - Multiple meal plan IDs

- **Processing:**
  - Generate combined shopping list
  - Format as CSV
  - Create downloadable file

- **Outputs:**
  - Success: CSV file download
  - Failure: Error message

---

## 4. Non-Functional Requirements

### 4.1 Performance Requirements (NFR-1)

#### NFR-1.1 Response Time
- **Requirement:** API endpoints shall respond within 2 seconds for 95% of requests
- **Measurement:** Response time from request initiation to response completion
- **Rationale:** Ensures acceptable user experience
- **Implementation:** Database indexing, query optimization, caching

#### NFR-1.2 Throughput
- **Requirement:** System shall handle at least 100 concurrent users
- **Measurement:** Number of simultaneous active connections
- **Rationale:** Supports typical usage patterns
- **Implementation:** Load balancing, connection pooling, horizontal scaling

#### NFR-1.3 Database Query Optimization
- **Requirement:** All database queries shall use proper indexing
- **Measurement:** Query execution time analysis
- **Rationale:** Prevents performance degradation with large datasets
- **Implementation:** Index creation on frequently queried fields

#### NFR-1.4 Caching Strategy
- **Requirement:** Implement caching for frequently accessed data
- **Measurement:** Cache hit rate ≥ 80%
- **Rationale:** Reduces database load and improves response times
- **Implementation:** Redis caching for user profiles, recipes, ingredients

### 4.2 Scalability Requirements (NFR-2)

#### NFR-2.1 Horizontal Scaling
- **Requirement:** Application designed to run on multiple servers
- **Measurement:** Ability to add servers without code changes
- **Rationale:** Supports growth in user base
- **Implementation:** Stateless API design, load balancer configuration

#### NFR-2.2 Database Scaling
- **Requirement:** Support PostgreSQL replication and read replicas
- **Measurement:** Database can handle 1 million+ records
- **Rationale:** Supports large-scale data storage
- **Implementation:** Replication configuration, query routing

#### NFR-2.3 Stateless Design
- **Requirement:** API designed for horizontal scaling without session state
- **Measurement:** No server-specific session data
- **Rationale:** Enables load balancing across multiple servers
- **Implementation:** Token-based authentication, no server-side sessions

### 4.3 Reliability Requirements (NFR-3)

#### NFR-3.1 Availability
- **Requirement:** System shall maintain 99.5% uptime
- **Measurement:** (Uptime / Total Time) × 100
- **Rationale:** Ensures consistent service availability
- **Implementation:** Redundancy, failover mechanisms, monitoring

#### NFR-3.2 Error Handling
- **Requirement:** Graceful error handling with meaningful error messages
- **Measurement:** All error scenarios return appropriate HTTP status codes
- **Rationale:** Improves user experience and debugging
- **Implementation:** Try-catch blocks, custom exception handlers

#### NFR-3.3 Data Backup
- **Requirement:** Daily automated backups of database
- **Measurement:** Backup completion and verification
- **Rationale:** Protects against data loss
- **Implementation:** Automated backup scripts, backup verification

#### NFR-3.4 Recovery
- **Requirement:** Recovery Time Objective (RTO) of 1 hour
- **Measurement:** Time to restore service after failure
- **Rationale:** Minimizes service disruption
- **Implementation:** Backup restoration procedures, failover automation

### 4.4 Security Requirements (NFR-4)

#### NFR-4.1 Authentication
- **Requirement:** Token-based authentication for API access
- **Measurement:** All API endpoints require valid token
- **Rationale:** Prevents unauthorized access
- **Implementation:** DRF Token Authentication, token validation middleware

#### NFR-4.2 Authorization
- **Requirement:** Role-based access control (RBAC)
- **Measurement:** Users can only access their own data
- **Rationale:** Ensures data privacy and security
- **Implementation:** Permission classes, user ownership verification

#### NFR-4.3 Data Encryption
- **Requirement:** HTTPS/TLS 1.2+ for all communications
- **Measurement:** All traffic encrypted in transit
- **Rationale:** Protects data from interception
- **Implementation:** SSL/TLS certificates, HTTPS enforcement

#### NFR-4.4 Password Security
- **Requirement:** Bcrypt hashing for password storage
- **Measurement:** Passwords never stored in plaintext
- **Rationale:** Protects user accounts from compromise
- **Implementation:** Django password hashing, complexity requirements

#### NFR-4.5 SQL Injection Prevention
- **Requirement:** Parameterized queries for all database operations
- **Measurement:** No dynamic SQL construction
- **Rationale:** Prevents SQL injection attacks
- **Implementation:** Django ORM usage, prepared statements

#### NFR-4.6 CSRF Protection
- **Requirement:** CSRF tokens for state-changing operations
- **Measurement:** All POST/PUT/DELETE requests validated
- **Rationale:** Prevents cross-site request forgery attacks
- **Implementation:** Django CSRF middleware, token validation

#### NFR-4.7 Rate Limiting
- **Requirement:** API rate limiting to prevent abuse
- **Measurement:** Maximum 100 requests per minute per user
- **Rationale:** Prevents denial-of-service attacks
- **Implementation:** Throttling middleware, request counting

### 4.5 Usability Requirements (NFR-5)

#### NFR-5.1 User Interface
- **Requirement:** Intuitive and responsive design
- **Measurement:** User satisfaction survey ≥ 4/5
- **Rationale:** Improves user adoption and satisfaction
- **Implementation:** User-centered design, responsive CSS

#### NFR-5.2 Documentation
- **Requirement:** Comprehensive API documentation
- **Measurement:** All endpoints documented with examples
- **Rationale:** Enables third-party integration
- **Implementation:** API documentation, code comments

#### NFR-5.3 Error Messages
- **Requirement:** Clear and actionable error messages
- **Measurement:** Users understand error cause and resolution
- **Rationale:** Improves user experience
- **Implementation:** Descriptive error messages, helpful suggestions

#### NFR-5.4 Accessibility
- **Requirement:** WCAG 2.1 AA compliance
- **Measurement:** Accessibility audit results
- **Rationale:** Ensures usability for all users
- **Implementation:** Semantic HTML, ARIA labels, keyboard navigation

### 4.6 Maintainability Requirements (NFR-6)

#### NFR-6.1 Code Quality
- **Requirement:** Follow PEP 8 style guidelines
- **Measurement:** Code review approval, linting tools
- **Rationale:** Improves code readability and maintenance
- **Implementation:** Pylint, Black formatter, code reviews

#### NFR-6.2 Documentation
- **Requirement:** Inline code comments and docstrings
- **Measurement:** All functions documented
- **Rationale:** Facilitates code understanding and maintenance
- **Implementation:** Docstring requirements, comment standards

#### NFR-6.3 Testing
- **Requirement:** Unit and integration test coverage ≥ 80%
- **Measurement:** Code coverage analysis
- **Rationale:** Ensures code quality and prevents regressions
- **Implementation:** pytest, coverage.py, CI/CD integration

#### NFR-6.4 Version Control
- **Requirement:** Git-based version control with meaningful commits
- **Measurement:** Commit history clarity and completeness
- **Rationale:** Enables collaboration and change tracking
- **Implementation:** Git workflow, commit message standards

### 4.7 Compatibility Requirements (NFR-7)

#### NFR-7.1 Browser Support
- **Requirement:** Support for latest versions of major browsers
- **Measurement:** Cross-browser testing results
- **Rationale:** Ensures broad user accessibility
- **Implementation:** Browser compatibility testing, polyfills

#### NFR-7.2 API Versioning
- **Requirement:** Support for API versioning
- **Measurement:** Multiple API versions available
- **Rationale:** Enables backward compatibility during updates
- **Implementation:** URL-based versioning, version negotiation

#### NFR-7.3 Database Compatibility
- **Requirement:** PostgreSQL 12 or higher
- **Measurement:** Database version verification
- **Rationale:** Ensures feature compatibility
- **Implementation:** Version-specific features, migration scripts

#### NFR-7.4 Python Compatibility
- **Requirement:** Python 3.9 or higher
- **Measurement:** Python version verification
- **Rationale:** Ensures language feature compatibility
- **Implementation:** Version-specific syntax, dependency management

---

## 5. System Architecture

### 5.1 Architectural Overview

The MealPlanner application follows a layered architecture pattern with clear separation of concerns:

\`\`\`
┌─────────────────────────────────────────────────────────────┐
│                    Presentation Layer                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Web Browser Interface  │  REST API Consumers        │   │
│  │  (HTML/CSS/JavaScript)  │  (Mobile Apps, etc.)       │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP/HTTPS
┌────────────────────────▼────────────────────────────────────┐
│                    API Layer (DRF)                           │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Authentication Endpoints                            │   │
│  │  Recipe Endpoints                                    │   │
│  │  Meal Plan Endpoints                                 │   │
│  │  Shopping List Endpoints                             │   │
│  │  Tag/Ingredient Endpoints                            │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│              Business Logic Layer                            │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Serializers (Data Validation & Transformation)      │   │
│  │  ViewSets (Request Handling & Response)              │   │
│  │  Filters (Search & Filtering Logic)                  │   │
│  │  Utils (Shopping List Generation Algorithm)          │   │
│  │  Permissions (Authorization Logic)                   │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│              Data Access Layer (ORM)                         │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Django ORM                                          │   │
│  │  Query Builders                                      │   │
│  │  Model Managers                                      │   │
│  │  Database Transactions                               │   │
│  └──────────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│            Database Layer (PostgreSQL)                       │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  User Tables                                         │   │
│  │  Recipe Tables                                       │   │
│  │  Meal Plan Tables                                    │   │
│  │  Ingredient Tables                                   │   │
│  │  Relationship Tables                                 │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
\`\`\`

### 5.2 Component Diagram

\`\`\`
┌─────────────────────────────────────────────────────────────┐
│                    MealPlanner System                        │
│                                                              │
│  ┌──────────────────┐  ┌──────────────────┐                │
│  │  Web Interface   │  │  API Consumers   │                │
│  └────────┬─────────┘  └────────┬─────────┘                │
│           │                     │                           │
│           └─────────┬───────────┘                           │
│                     │                                       │
│           ┌─────────▼──────────┐                           │
│           │   Django Server    │                           │
│           │  ┌──────────────┐  │                           │
│           │  │ URL Router   │  │                           │
│           │  └──────┬───────┘  │                           │
│           │         │          │                           │
│           │  ┌──────▼──────────────────────┐               │
│           │  │  ViewSets & Views           │               │
│           │  │  ├─ AuthViewSet             │               │
│           │  │  ├─ RecipeViewSet           │               │
│           │  │  ├─ MealPlanViewSet         │               │
│           │  │  └─ ShoppingListViewSet     │               │
│           │  └──────┬─────────────────────┘               │
│           │         │                                      │
│           │  ┌──────▼──────────────────────┐               │
│           │  │  Serializers & Validators   │               │
│           │  │  ├─ UserSerializer          │               │
│           │  │  ├─ RecipeSerializer        │               │
│           │  │  └─ MealPlanSerializer      │               │
│           │  └──────┬─────────────────────┘               │
│           │         │                                      │
│           │  ┌──────▼──────────────────────┐               │
│           │  │  Business Logic             │               │
│           │  │  ├─ Filters                 │               │
│           │  │  ├─ Permissions             │               │
│           │  │  └─ Utils                   │               │
│           │  └──────┬─────────────────────┘               │
│           │         │                                      │
│           │  ┌──────▼──────────────────────┐               │
│           │  │  Django ORM Models          │               │
│           │  │  ├─ User                    │               │
│           │  │  ├─ Recipe                  │               │
│           │  │  ├─ MealPlan                │               │
│           │  │  └─ Ingredient              │               │
│           │  └──────┬─────────────────────┘               │
│           │         │                                      │
│           └─────────┼──────────────────────┘               │
│                     │                                       │
│           ┌─────────▼──────────┐                           │
│           │  PostgreSQL DB     │                           │
│           │  ├─ Users          │                           │
│           │  ├─ Recipes        │                           │
│           │  ├─ MealPlans      │                           │
│           │  └─ Ingredients    │                           │
│           └────────────────────┘                           │
│                                                              │
└─────────────────────────────────────────────────────────────┘
\`\`\`

### 5.3 Technology Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Framework** | Django | 4.2.7+ | Web framework |
| **API** | Django REST Framework | 3.14+ | RESTful API |
| **Database** | PostgreSQL | 12+ | Data persistence |
| **Authentication** | DRF Tokens | Built-in | API authentication |
| **Serialization** | DRF Serializers | Built-in | Data validation |
| **ORM** | Django ORM | Built-in | Database abstraction |
| **Filtering** | django-filter | 23.0+ | Query filtering |
| **Containerization** | Docker | 20.10+ | Application containerization |
| **Orchestration** | Docker Compose | 1.29+ | Multi-container management |
| **Web Server** | Gunicorn | 20.0+ | WSGI server |
| **Reverse Proxy** | Nginx | 1.20+ | Load balancing |
| **Language** | Python | 3.9+ | Backend language |

---

## 6. Data Requirements

### 6.1 Data Models and Entity Relationships

#### 6.1.1 User Model (Django Built-in)
**Purpose:** Store user account information and authentication credentials

**Attributes:**
| Attribute | Type | Constraints | Description |
|-----------|------|-----------|-------------|
| id | Integer | Primary Key, Auto-increment | Unique user identifier |
| username | String(150) | Unique, Not Null | User login name |
| email | String(254) | Unique, Not Null | User email address |
| password | String(128) | Not Null | Hashed password |
| first_name | String(150) | Optional | User's first name |
| last_name | String(150) | Optional | User's last name |
| is_active | Boolean | Default: True | Account active status |
| is_staff | Boolean | Default: False | Staff privileges |
| date_joined | DateTime | Auto-set | Account creation timestamp |
| last_login | DateTime | Auto-update | Last login timestamp |

**Relationships:**
- One-to-Many: User → Recipe
- One-to-Many: User → MealPlan
- One-to-Many: User → Tag

#### 6.1.2 Tag Model
**Purpose:** Store user-defined recipe categories

**Attributes:**
| Attribute | Type | Constraints | Description |
|-----------|------|-----------|-------------|
| id | Integer | Primary Key | Unique tag identifier |
| name | String(100) | Not Null | Tag name |
| user_id | Integer | Foreign Key (User) | Tag owner |
| created_at | DateTime | Auto-set | Creation timestamp |

**Constraints:**
- Unique constraint on (user_id, name)
- Cascade delete when user deleted

**Relationships:**
- Many-to-One: Tag → User
- Many-to-Many: Tag ← → Recipe

#### 6.1.3 Ingredient Model
**Purpose:** Store global ingredient database

**Attributes:**
| Attribute | Type | Constraints | Description |
|-----------|------|-----------|-------------|
| id | Integer | Primary Key | Unique ingredient identifier |
| name | String(200) | Unique, Not Null | Ingredient name |
| created_at | DateTime | Auto-set | Creation timestamp |

**Constraints:**
- Unique constraint on name (case-insensitive)
- No cascade delete (shared resource)

**Relationships:**
- One-to-Many: Ingredient → RecipeIngredient

#### 6.1.4 Recipe Model
**Purpose:** Store user recipes with metadata

**Attributes:**
| Attribute | Type | Constraints | Description |
|-----------|------|-----------|-------------|
| id | Integer | Primary Key | Unique recipe identifier |
| user_id | Integer | Foreign Key (User) | Recipe owner |
| title | String(200) | Not Null | Recipe name |
| description | Text | Optional | Recipe description |
| instructions | Text | Not Null | Cooking instructions |
| servings | Integer | Not Null, > 0 | Number of servings |
| cook_time_minutes | Integer | Not Null, ≥ 0 | Preparation time |
| created_at | DateTime | Auto-set | Creation timestamp |
| updated_at | DateTime | Auto-update | Last modification timestamp |

**Constraints:**
- Unique constraint on (user_id, title)
- Cascade delete when user deleted

**Relationships:**
- Many-to-One: Recipe → User
- Many-to-Many: Recipe ← → Tag
- One-to-Many: Recipe → RecipeIngredient
- One-to-Many: Recipe → Meal

#### 6.1.5 RecipeIngredient Model
**Purpose:** Bridge table linking recipes to ingredients with quantities

**Attributes:**
| Attribute | Type | Constraints | Description |
|-----------|------|-----------|-------------|
| id | Integer | Primary Key | Unique relationship identifier |
| recipe_id | Integer | Foreign Key (Recipe) | Associated recipe |
| ingredient_id | Integer | Foreign Key (Ingredient) | Associated ingredient |
| quantity | Decimal(10,2) | Not Null, > 0 | Ingredient quantity |
| unit | String(50) | Not Null | Measurement unit |
| note | String(200) | Optional | Additional notes |

**Constraints:**
- Unique constraint on (recipe_id, ingredient_id)
- Cascade delete when recipe deleted

**Relationships:**
- Many-to-One: RecipeIngredient → Recipe
- Many-to-One: RecipeIngredient → Ingredient

#### 6.1.6 MealPlan Model
**Purpose:** Store weekly meal plans

**Attributes:**
| Attribute | Type | Constraints | Description |
|-----------|------|-----------|-------------|
| id | Integer | Primary Key | Unique meal plan identifier |
| user_id | Integer | Foreign Key (User) | Plan owner |
| name | String(200) | Not Null | Plan name |
| start_date | Date | Not Null | Plan start date |
| end_date | Date | Not Null | Plan end date |
| created_at | DateTime | Auto-set | Creation timestamp |
| updated_at | DateTime | Auto-update | Last modification timestamp |

**Constraints:**
- end_date > start_date
- Cascade delete when user deleted

**Relationships:**
- Many-to-One: MealPlan → User
- One-to-Many: MealPlan → Meal

#### 6.1.7 Meal Model
**Purpose:** Store individual meals within meal plans

**Attributes:**
| Attribute | Type | Constraints | Description |
|-----------|------|-----------|-------------|
| id | Integer | Primary Key | Unique meal identifier |
| meal_plan_id | Integer | Foreign Key (MealPlan) | Associated meal plan |
| recipe_id | Integer | Foreign Key (Recipe) | Associated recipe |
| date | Date | Not Null | Meal date |
| meal_type | String(20) | Not Null, Choice | breakfast/lunch/dinner/snack |
| servings | Integer | Not Null, > 0 | Number of servings |

**Constraints:**
- date must be within meal_plan date range
- Cascade delete when meal plan deleted

**Relationships:**
- Many-to-One: Meal → MealPlan
- Many-to-One: Meal → Recipe

### 6.2 Entity Relationship Diagram

\`\`\`
┌─────────────┐
│    User     │
├─────────────┤
│ id (PK)     │
│ username    │
│ email       │
│ password    │
│ first_name  │
│ last_name   │
│ is_active   │
│ date_joined │
└──────┬──────┘
       │
       ├─────────────────┬──────────────────┬──────────────────┐
       │                 │                  │                  │
       │ 1:N             │ 1:N              │ 1:N              │
       │                 │                  │                  │
   ┌───▼────────┐   ┌────▼──────────┐  ┌───▼──────────┐
   │   Recipe   │   │   MealPlan    │  │     Tag      │
   ├────────────┤   ├───────────────┤  ├──────────────┤
   │ id (PK)    │   │ id (PK)       │  │ id (PK)      │
   │ user_id(FK)│   │ user_id (FK)  │  │ user_id (FK) │
   │ title      │   │ name          │  │ name         │
   │ description│   │ start_date    │  │ created_at   │
   │ instructions   │ end_date      │  └──────────────┘
   │ servings   │   │ created_at    │
   │ cook_time  │   │ updated_at    │
   │ created_at │   └───┬───────────┘
   │ updated_at │       │
   └────┬───────┘       │ 1:N
       │                │
       │ M:N            │
       │                │
   ┌───▼──────────────┐ │
   │ RecipeIngredient │ │
   ├──────────────────┤ │
   │ id (PK)          │ │
   │ recipe_id (FK)   │ │
   │ ingredient_id(FK)│ │
   │ quantity         │ │
   │ unit             │ │
   │ note             │ │
   └────┬─────────────┘ │
        │               │
        │ N:1           │
        │               │
   ┌────▼──────────┐    │
   │  Ingredient   │    │
   ├───────────────┤    │
   │ id (PK)       │    │
   │ name          │    │
   │ created_at    │    │
   └───────────────┘    │
                        │
                    ┌───▼────────┐
                    │    Meal    │
                    ├────────────┤
                    │ id (PK)    │
                    │ meal_plan_id(FK)
                    │ recipe_id(FK)
                    │ date       │
                    │ meal_type  │
                    │ servings   │
                    └────────────┘
\`\`\`

### 6.3 Data Validation Rules

#### User Data Validation
- **Username:**
  - Length: 3-30 characters
  - Pattern: Alphanumeric and underscores only
  - Uniqueness: Must be unique across system
  - Required: Yes

- **Email:**
  - Format: Valid email format (RFC 5322)
  - Uniqueness: Must be unique across system
  - Required: Yes

- **Password:**
  - Length: Minimum 8 characters
  - Complexity: Must include uppercase, lowercase, number, special character
  - Required: Yes

#### Recipe Data Validation
- **Title:**
  - Length: 1-200 characters
  - Uniqueness: Unique per user
  - Required: Yes

- **Servings:**
  - Type: Positive integer
  - Range: 1-100
  - Required: Yes

- **Cook Time:**
  - Type: Non-negative integer
  - Range: 0-1440 minutes (24 hours)
  - Required: Yes

#### Ingredient Data Validation
- **Quantity:**
  - Type: Positive decimal
  - Precision: 2 decimal places
  - Range: 0.01-9999.99
  - Required: Yes

- **Unit:**
  - Type: String
  - Length: 1-50 characters
  - Examples: grams, cups, tbsp, pieces, ml
  - Required: Yes

#### Meal Data Validation
- **Date:**
  - Format: YYYY-MM-DD
  - Range: Within meal plan date range
  - Required: Yes

- **Meal Type:**
  - Type: Choice field
  - Valid values: breakfast, lunch, dinner, snack
  - Required: Yes

- **Servings:**
  - Type: Positive integer
  - Range: 1-100
  - Required: Yes

### 6.4 Data Retention and Archival

| Data Type | Retention Period | Archival | Deletion |
|-----------|-----------------|----------|----------|
| User Account | Until deletion | No | On user request |
| Recipes | Until deletion | No | On user request |
| Meal Plans | Until deletion | No | On user request |
| Audit Logs | 90 days | Yes | Automatic |
| Backup Data | 30 days | Yes | Automatic |

### 6.5 Data Privacy and Security

- **User Data Isolation:** All queries filtered by user_id
- **Password Security:** Bcrypt hashing with salt
- **Data Encryption:** HTTPS/TLS for transit, encrypted at rest (future)
- **Access Control:** Token-based authentication
- **Audit Logging:** All modifications logged with timestamp and user

---

## 7. Use Cases and Scenarios

### 7.1 Use Case Diagram

\`\`\`
                    ┌─────────────────────┐
                    │   MealPlanner       │
                    │   System            │
                    └─────────────────────┘
                              │
                ┌─────────────┼─────────────┐
                │             │             │
            ┌───▼────┐   ┌────▼────┐   ┌───▼────┐
            │  User  │   │  Admin   │   │  API   │
            │        │   │          │   │Consumer│
            └───┬────┘   └────┬─────┘   └───┬────┘
                │             │             │
        ┌───────┼─────────────┼─────────────┼───────┐
        │       │             │             │       │
    ┌───▼──┐ ┌─▼──┐ ┌──────┐ ┌──────┐ ┌───▼──┐ ┌─▼──┐
    │Auth  │ │Mgmt│ │Recipes│ │Meals │ │Shop  │ │API │
    │      │ │    │ │       │ │      │ │List  │ │    │
    └──────┘ └────┘ └───────┘ └──────┘ └──────┘ └────┘
\`\`\`

### 7.2 Primary Use Cases

#### UC-1: User Registration and Authentication

**Actor:** End User  
**Preconditions:** User has internet access, no existing account  
**Main Flow:**
1. User navigates to registration page
2. User enters username, email, password
3. System validates inputs
4. System creates user account
5. System generates authentication token
6. System displays success message
7. User is redirected to login page

**Alternative Flows:**
- Username already exists: Display error, suggest alternatives
- Weak password: Display requirements, ask for stronger password
- Invalid email: Display error, ask for valid email

**Postconditions:** User account created, ready to login

---

#### UC-2: Create and Manage Recipes

**Actor:** End User  
**Preconditions:** User authenticated, has valid session  
**Main Flow:**
1. User navigates to recipe creation page
2. User enters recipe details (title, description, instructions)
3. User specifies servings and cook time
4. User adds ingredients with quantities
5. User assigns tags
6. User submits form
7. System validates all inputs
8. System creates recipe record
9. System displays success message
10. User is redirected to recipe detail page

**Alternative Flows:**
- Missing required fields: Display validation errors
- Ingredient doesn't exist: System creates new ingredient
- Duplicate recipe title: Display error, suggest renaming

**Postconditions:** Recipe created and available for meal planning

---

#### UC-3: Plan Weekly Meals

**Actor:** End User  
**Preconditions:** User authenticated, has recipes created  
**Main Flow:**
1. User navigates to meal planning page
2. User creates new meal plan (name, date range)
3. User selects recipes for each day/meal type
4. User specifies servings for each meal
5. User reviews meal plan
6. User saves meal plan
7. System validates date ranges
8. System creates meal plan record
9. System displays success message

**Alternative Flows:**
- Date range invalid: Display error, ask for valid dates
- Recipe not found: Display error, ask to select valid recipe
- Meal date outside plan range: Display error, ask for valid date

**Postconditions:** Meal plan created and ready for shopping list generation

---

#### UC-4: Generate Shopping List

**Actor:** End User  
**Preconditions:** User authenticated, has meal plan created  
**Main Flow:**
1. User navigates to meal plan detail page
2. User clicks "Generate Shopping List"
3. System retrieves all meals in plan
4. System extracts ingredients from recipes
5. System scales quantities by servings
6. System aggregates ingredients by type
7. System displays shopping list
8. User can export as CSV
9. System generates CSV file
10. User downloads file

**Alternative Flows:**
- No meals in plan: Display message, suggest adding meals
- Export format not supported: Display error, suggest alternative

**Postconditions:** Shopping list generated and available for download

---

#### UC-5: Search and Filter Recipes

**Actor:** End User  
**Preconditions:** User authenticated, has recipes created  
**Main Flow:**
1. User navigates to recipe list page
2. User enters search query (optional)
3. User selects tags to filter (optional)
4. System queries recipes matching criteria
5. System displays filtered results
6. User can click on recipe to view details
7. User can edit or delete recipe

**Alternative Flows:**
- No matching recipes: Display message, suggest different search
- Multiple tags selected: Apply AND logic (all tags required)

**Postconditions:** Recipes displayed according to search/filter criteria

---

### 7.3 Scenario Examples

#### Scenario 1: Weekly Meal Planning

**User:** Sarah, busy professional  
**Goal:** Plan meals for the week and generate shopping list

**Steps:**
1. Sarah logs into MealPlanner
2. She creates a new meal plan for Jan 15-21
3. She searches for "quick" recipes (≤30 minutes)
4. She adds Spaghetti Carbonara for Monday dinner (4 servings)
5. She adds Chicken Stir-fry for Tuesday dinner (4 servings)
6. She adds Salad for Wednesday lunch (2 servings)
7. She reviews the meal plan
8. She generates shopping list
9. She exports shopping list as CSV
10. She opens CSV in Excel and prints it
11. She goes shopping with the list

**Outcome:** Sarah has a planned week of meals and organized shopping list

---

#### Scenario 2: Recipe Organization

**User:** Mike, home cook  
**Goal:** Organize recipes by cuisine type

**Steps:**
1. Mike logs into MealPlanner
2. He creates tags: "Italian", "Asian", "Mexican", "Vegetarian"
3. He creates a new recipe for Pasta Primavera
4. He tags it with "Italian" and "Vegetarian"
5. He creates a recipe for Pad Thai
6. He tags it with "Asian"
7. He searches for recipes tagged "Italian"
8. He sees all Italian recipes
9. He can filter by multiple tags
10. He can easily find recipes matching his mood

**Outcome:** Mike has organized recipe collection for easy browsing

---

#### Scenario 3: API Integration

**User:** Developer integrating MealPlanner API  
**Goal:** Build mobile app using MealPlanner API

**Steps:**
1. Developer registers for API access
2. Developer receives authentication token
3. Developer implements user registration endpoint
4. Developer implements recipe listing endpoint
5. Developer implements meal planning endpoint
6. Developer implements shopping list generation
7. Developer tests all endpoints
8. Developer deploys mobile app
9. Mobile app users can access MealPlanner features
10. Mobile app syncs with web application

**Outcome:** Mobile app successfully integrated with MealPlanner API

---

## 8. Constraints and Assumptions

### 8.1 Technical Constraints

#### 8.1.1 Framework and Language
- **Constraint:** Must use Django 4.2.7 or compatible version
- **Impact:** Limits to Python-based development
- **Rationale:** Specified requirement for academic project

#### 8.1.2 Database
- **Constraint:** PostgreSQL required (no SQLite in production)
- **Impact:** Requires database server setup
- **Rationale:** Ensures scalability and reliability

#### 8.1.3 Containerization
- **Constraint:** Docker containerization required
- **Impact:** Requires Docker installation and knowledge
- **Rationale:** Ensures consistent deployment environment

#### 8.1.4 API Design
- **Constraint:** RESTful API architecture required
- **Impact:** Limits to REST principles and conventions
- **Rationale:** Industry standard for web APIs

### 8.2 Business Constraints

#### 8.2.1 Timeline
- **Constraint:** Project must be completed within academic semester
- **Impact:** Limits scope and feature set
- **Rationale:** Academic deadline requirement

#### 8.2.2 Budget
- **Constraint:** Limited to open-source and free tools
- **Impact:** No commercial software or services
- **Rationale:** Academic project budget limitation

#### 8.2.3 Team Size
- **Constraint:** Single developer or small team
- **Impact:** Limits parallel development
- **Rationale:** Academic project scope

#### 8.2.4 Support
- **Constraint:** Community-based support only
- **Impact:** No commercial support available
- **Rationale:** Open-source project nature

### 8.3 Regulatory Constraints

#### 8.3.1 Data Privacy
- **Constraint:** GDPR compliance for user data
- **Impact:** Must implement data protection measures
- **Rationale:** Legal requirement for EU users

#### 8.3.2 Accessibility
- **Constraint:** WCAG 2.1 AA compliance
- **Impact:** Must implement accessibility features
- **Rationale:** Legal requirement for public websites

#### 8.3.3 Security
- **Constraint:** OWASP Top 10 vulnerability prevention
- **Impact:** Must implement security best practices
- **Rationale:** Industry standard security requirements

### 8.4 Assumptions

#### 8.4.1 User Assumptions
- Users have valid email addresses
- Users will use strong passwords
- Users have basic computer literacy
- Users have internet connectivity
- Users understand meal planning concepts

#### 8.4.2 System Assumptions
- Database backups are performed externally
- System clock is synchronized across servers
- Network connectivity is stable
- PostgreSQL is properly configured
- Docker is properly installed

#### 8.4.3 Data Assumptions
- Ingredients are in English language
- Measurements use standard units (grams, cups, tbsp, etc.)
- Recipes are for human consumption
- Meal types are standard (breakfast, lunch, dinner, snack)

#### 8.4.4 Operational Assumptions
- System will be deployed on Linux servers
- HTTPS/TLS certificates will be provided
- Email service will be available (future)
- Monitoring and alerting will be configured

### 8.5 Dependencies

#### 8.5.1 External Dependencies
- Django 4.2.7+
- Django REST Framework 3.14+
- PostgreSQL 12+
- Python 3.9+
- Docker & Docker Compose

#### 8.5.2 Internal Dependencies
- All models depend on User model
- Meal depends on MealPlan and Recipe
- RecipeIngredient depends on Recipe and Ingredient
- Shopping list generation depends on Meal and Recipe

---

## 9. Risk Analysis and Mitigation

### 9.1 Risk Assessment Matrix

| Risk | Probability | Impact | Severity | Mitigation |
|------|------------|--------|----------|-----------|
| Database performance degradation | Medium | High | High | Implement indexing, query optimization |
| Security vulnerabilities | Low | Critical | Critical | Security audits, OWASP compliance |
| Data loss | Low | Critical | Critical | Automated backups, disaster recovery |
| API rate limiting bypass | Low | Medium | Medium | Implement throttling, monitoring |
| User data privacy breach | Low | Critical | Critical | Encryption, access control, auditing |
| Scalability issues | Medium | High | High | Load testing, horizontal scaling |
| Third-party dependency failures | Low | Medium | Medium | Vendor lock-in prevention |
| Deployment failures | Medium | High | High | CI/CD pipeline, rollback procedures |

### 9.2 Risk Mitigation Strategies

#### Risk 1: Database Performance Degradation
**Mitigation:**
- Implement database indexing on frequently queried fields
- Use query optimization techniques
- Implement caching layer (Redis)
- Regular performance monitoring and analysis
- Load testing before production deployment

#### Risk 2: Security Vulnerabilities
**Mitigation:**
- Follow OWASP Top 10 guidelines
- Regular security audits and penetration testing
- Implement input validation and sanitization
- Use parameterized queries to prevent SQL injection
- Implement rate limiting and CSRF protection
- Keep dependencies updated

#### Risk 3: Data Loss
**Mitigation:**
- Implement automated daily backups
- Test backup restoration procedures
- Maintain backup redundancy (multiple locations)
- Implement transaction logging
- Document disaster recovery procedures

#### Risk 4: API Rate Limiting Bypass
**Mitigation:**
- Implement throttling middleware
- Monitor API usage patterns
- Implement IP-based rate limiting
- Implement user-based rate limiting
- Alert on suspicious activity

#### Risk 5: User Data Privacy Breach
**Mitigation:**
- Implement HTTPS/TLS encryption
- Encrypt sensitive data at rest
- Implement access control and authentication
- Audit all data access
- Implement data retention policies
- GDPR compliance measures

#### Risk 6: Scalability Issues
**Mitigation:**
- Design for horizontal scaling
- Implement load balancing
- Use stateless API design
- Implement caching strategies
- Perform load testing
- Monitor system metrics

#### Risk 7: Third-party Dependency Failures
**Mitigation:**
- Use well-maintained, popular libraries
- Monitor dependency updates
- Implement fallback mechanisms
- Document dependency requirements
- Regular dependency audits

#### Risk 8: Deployment Failures
**Mitigation:**
- Implement CI/CD pipeline
- Automated testing before deployment
- Implement rollback procedures
- Document deployment procedures
- Test deployment in staging environment

---

## 10. Testing Requirements

### 10.1 Testing Strategy

The testing strategy follows a pyramid approach:

\`\`\`
        ┌─────────────────┐
        │  End-to-End     │
        │  Tests (10%)    │
        ├─────────────────┤
        │  Integration    │
        │  Tests (30%)    │
        ├─────────────────┤
        │  Unit Tests     │
        │  (60%)          │
        └─────────────────┘
\`\`\`

### 10.2 Unit Testing

**Scope:** Individual functions and methods  
**Framework:** pytest  
**Coverage Target:** ≥80%

**Test Categories:**
- Model validation tests
- Serializer validation tests
- Utility function tests
- Permission tests
- Filter tests

**Example Test Cases:**
\`\`\`python
# Test recipe creation
def test_create_recipe():
    user = User.objects.create_user('testuser', 'test@example.com', 'pass123')
    recipe = Recipe.objects.create(
        user=user,
        title='Test Recipe',
        instructions='Test instructions',
        servings=4,
        cook_time_minutes=30
    )
    assert recipe.id is not None
    assert recipe.user == user

# Test ingredient aggregation
def test_shopping_list_aggregation():
    # Create test data
    # Generate shopping list
    # Assert aggregation is correct
    pass
\`\`\`

### 10.3 Integration Testing

**Scope:** Multiple components working together  
**Framework:** pytest + Django TestCase  
**Coverage Target:** ≥70%

**Test Categories:**
- API endpoint tests
- Database transaction tests
- Authentication flow tests
- Permission enforcement tests
- Data consistency tests

**Example Test Cases:**
\`\`\`python
# Test recipe creation API
def test_create_recipe_api():
    client = APIClient()
    user = User.objects.create_user('testuser', 'test@example.com', 'pass123')
    token = Token.objects.create(user=user)
    client.credentials(HTTP_AUTHORIZATION='Token ' + token.key)
    
    response = client.post('/api/recipes/', {
        'title': 'Test Recipe',
        'instructions': 'Test',
        'servings': 4,
        'cook_time_minutes': 30,
        'ingredients_data': [...]
    })
    
    assert response.status_code == 201
    assert Recipe.objects.count() == 1

# Test shopping list generation
def test_shopping_list_generation_api():
    # Create test meal plan
    # Generate shopping list via API
    # Assert response contains correct data
    pass
\`\`\`

### 10.4 End-to-End Testing

**Scope:** Complete user workflows  
**Framework:** Selenium or Playwright  
**Coverage Target:** ≥50%

**Test Scenarios:**
- User registration and login
- Recipe creation and management
- Meal plan creation
- Shopping list generation and export
- Search and filtering

### 10.5 Performance Testing

**Scope:** System performance under load  
**Framework:** Locust or Apache JMeter  
**Targets:**
- Response time: < 2 seconds for 95% of requests
- Throughput: ≥ 100 concurrent users
- Database query time: < 500ms

### 10.6 Security Testing

**Scope:** Security vulnerabilities  
**Methods:**
- OWASP Top 10 vulnerability scanning
- SQL injection testing
- XSS vulnerability testing
- CSRF protection testing
- Authentication bypass testing
- Authorization bypass testing

### 10.7 Accessibility Testing

**Scope:** WCAG 2.1 AA compliance  
**Tools:**
- Axe DevTools
- WAVE
- Lighthouse
- Manual testing

**Test Categories:**
- Keyboard navigation
- Screen reader compatibility
- Color contrast
- Form labels and validation
- Focus management

---

## 11. Future Enhancements

### 11.1 Phase 2 Features (6-12 months)

#### 11.1.1 Nutritional Information
- Track calories, macronutrients, micronutrients
- Nutritional database integration
- Daily nutritional goals
- Meal plan nutritional analysis

#### 11.1.2 Dietary Restrictions
- Allergy management
- Dietary preference support (vegan, gluten-free, etc.)
- Recipe filtering by dietary restrictions
- Automatic recipe suggestions

#### 11.1.3 Recipe Ratings and Reviews
- User ratings (1-5 stars)
- User reviews and comments
- Rating aggregation
- Popular recipes ranking

#### 11.1.4 Social Features
- Share recipes with other users
- Recipe collections/cookbooks
- Follow other users
- Social feed

#### 11.1.5 Mobile Applications
- Native iOS application
- Native Android application
- Offline functionality
- Push notifications

### 11.2 Phase 3 Features (12-24 months)

#### 11.2.1 AI Recommendations
- Machine learning-based recipe suggestions
- Personalized recommendations
- Seasonal recipe suggestions
- Dietary goal optimization

#### 11.2.2 Grocery Store Integration
- Price comparison across stores
- Online ordering integration
- Delivery service integration
- Coupon and discount integration

#### 11.2.3 Meal Prep Guides
- Step-by-step preparation instructions
- Video tutorials
- Ingredient prep timing
- Equipment requirements

#### 11.2.4 Nutrition Planning
- Meal plan optimization for health goals
- Calorie tracking
- Macro balancing
- Supplement recommendations

#### 11.2.5 Multi-language Support
- Internationalization (i18n)
- Multiple language support
- Regional recipe databases
- Localized measurements

### 11.3 Phase 4 Features (24+ months)

#### 11.3.1 Voice Commands
- Voice-activated recipe search
- Voice-activated meal planning
- Voice-activated shopping list generation
- Smart speaker integration

#### 11.3.2 Augmented Reality
- AR cooking instructions
- AR ingredient visualization
- AR nutrition information
- AR meal planning

#### 11.3.3 IoT Integration
- Smart kitchen device integration
- Smart refrigerator integration
- Smart scale integration
- Automatic inventory tracking

#### 11.3.4 Blockchain Features
- Decentralized recipe sharing
- Recipe verification and authenticity
- Cryptocurrency payments
- Smart contracts for recipe licensing

---

## 12. Glossary

| Term | Definition |
|------|-----------|
| **API** | Application Programming Interface - set of protocols for software communication |
| **Authentication** | Process of verifying user identity |
| **Authorization** | Process of determining user permissions |
| **CRUD** | Create, Read, Update, Delete operations |
| **CSV** | Comma-Separated Values file format |
| **DRF** | Django REST Framework - toolkit for building REST APIs |
| **Entity** | Object or concept represented in database |
| **Foreign Key** | Database field referencing another table's primary key |
| **HTTP** | HyperText Transfer Protocol |
| **HTTPS** | HTTP Secure (encrypted) |
| **JSON** | JavaScript Object Notation - data format |
| **Meal Plan** | Weekly schedule of meals |
| **Middleware** | Software component processing requests/responses |
| **Model** | Database table representation in code |
| **ORM** | Object-Relational Mapping - database abstraction layer |
| **Primary Key** | Unique identifier for database record |
| **REST** | Representational State Transfer - API architecture style |
| **Serializer** | Component converting data to/from JSON |
| **Token** | Authentication credential for API access |
| **ViewSet** | DRF component handling API endpoints |
| **WCAG** | Web Content Accessibility Guidelines |

---

## 13. References and Standards

### 13.1 Documentation References
- [Django Official Documentation](https://docs.djangoproject.com/)
- [Django REST Framework Documentation](https://www.django-rest-framework.org/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Docker Documentation](https://docs.docker.com/)

### 13.2 Standards and Best Practices
- [REST API Best Practices](https://restfulapi.net/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [PEP 8 Python Style Guide](https://www.python.org/dev/peps/pep-0008/)
- [GDPR Compliance](https://gdpr-info.eu/)

### 13.3 Related Technologies
- Python 3.9+
- Django 4.2.7+
- PostgreSQL 12+
- Docker 20.10+
- Gunicorn 20.0+
- Nginx 1.20+

---

## 14. Document Approval and Sign-off

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Project Manager | _________________ | __________ | _________________ |
| Technical Lead | _________________ | __________ | _________________ |
| Product Owner | _________________ | __________ | _________________ |
| QA Lead | _________________ | __________ | _________________ |
| Instructor | _________________ | __________ | _________________ |

---

## 15. Document History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-01-15 | Initial | Initial SRS document |
| 2.0 | 2025-01-15 | Revision | University-level detailed SRS with comprehensive sections |

---

**End of Software Requirements Specification Document**

This comprehensive SRS document is suitable for university submission and includes all necessary sections for academic evaluation.
