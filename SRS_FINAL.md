# Software Requirements Specification (SRS)
## MealPlanner Django Web Application

**Document Version:** 3.0 (University Edition - Optimized)  
**Date:** January 15, 2025  
**Project Name:** MealPlanner  
**Institution:** [Your University Name]  
**Course:** [Course Code and Name]  
**Submitted By:** [Your Name]  
**Student ID:** [Your ID]

---

## Executive Summary

The MealPlanner application is a comprehensive web-based meal planning and recipe management system designed to streamline meal preparation, recipe organization, and grocery shopping. This SRS provides complete specifications for functional and non-functional requirements, system architecture, and API design for the MealPlanner Django application.

---

## 1. Introduction

### 1.1 Purpose and Scope

**Purpose:** This SRS document serves as a comprehensive blueprint for development, implementation, and testing of the MealPlanner Django application.

**In Scope:**
- User authentication and account management
- Recipe creation, modification, and deletion with ingredient management
- Weekly meal planning with date-based scheduling
- Automated shopping list generation with quantity aggregation
- Advanced search and filtering capabilities
- RESTful API for programmatic access
- Web-based user interface
- Administrative dashboard

**Out of Scope:**
- Mobile native applications (Phase 2)
- Nutritional analysis and tracking
- Social networking features
- Payment processing
- Third-party grocery store integration

### 1.2 Document Organization

This SRS includes: Introduction, Overall Description, Functional Requirements, Non-Functional Requirements, System Architecture, Data Requirements, API Specifications, Use Cases, Constraints, Risk Analysis, Testing Requirements, Future Enhancements, and Glossary.

### 1.3 Key Definitions

| Term | Definition |
|------|-----------|
| API | Application Programming Interface |
| CRUD | Create, Read, Update, Delete operations |
| DRF | Django REST Framework |
| ORM | Object-Relational Mapping |
| REST | Representational State Transfer |
| Token | Authentication credential for API access |

---

## 2. Overall Description

### 2.1 Product Perspective

The MealPlanner application follows a client-server architecture with:
- **Frontend:** Web browser-based interface (HTML/CSS/JavaScript)
- **Backend:** Django REST API
- **Database:** PostgreSQL
- **Deployment:** Docker containerization

### 2.2 User Classes

**End Users:** Individuals aged 18-65 interested in meal planning and recipe organization. Frequency: Weekly meal planning (1-2 times/week), recipe browsing (2-3 times/week).

**System Administrators:** Technical professionals responsible for system maintenance, monitoring, and updates. Frequency: Daily monitoring, weekly maintenance.

**API Consumers:** Third-party developers integrating with MealPlanner API for mobile apps or services.

### 2.3 Operating Environment

**Server Requirements:**
- CPU: 2 cores (2.0 GHz+)
- RAM: 2 GB minimum, 4 GB recommended
- Storage: 20 GB minimum
- OS: Linux (Ubuntu 20.04 LTS+)

**Software Stack:**
- Python 3.9+
- Django 4.2.7+
- PostgreSQL 12+
- Docker 20.10+

**Client Requirements:**
- Modern web browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- JavaScript ES6 support
- Cookies enabled

---

## 3. Functional Requirements

### 3.1 User Authentication (FR-1)

**FR-1.1 User Registration**
- Users can create accounts with username, email, and password
- Password must be minimum 8 characters with uppercase, lowercase, number, special character
- Username and email must be unique
- System generates authentication token upon successful registration

**FR-1.2 User Login**
- Users authenticate with username/email and password
- System validates credentials and returns authentication token
- Failed attempts logged for security

**FR-1.3 User Logout**
- Users can invalidate authentication token
- Session data cleared upon logout

**FR-1.4 Profile Management**
- Users can view and update profile information
- Users can change email and personal details

### 3.2 Recipe Management (FR-2)

**FR-2.1 Create Recipe**
- Users can create recipes with title, description, instructions, servings, cook time
- Users add ingredients with quantities and units
- Users assign tags for organization
- System auto-creates ingredients if they don't exist

**FR-2.2 Read Recipe**
- Users can retrieve detailed recipe information
- Includes all ingredients with quantities and notes

**FR-2.3 Update Recipe**
- Users can modify recipe details and ingredients
- Changes reflected immediately

**FR-2.4 Delete Recipe**
- Users can permanently delete recipes
- Associated relationships handled appropriately

**FR-2.5 List Recipes**
- Users can retrieve paginated list of recipes
- Default: 20 recipes per page, maximum 100

**FR-2.6 Search Recipes**
- Full-text search on recipe titles, descriptions, and ingredients
- Case-insensitive matching

**FR-2.7 Filter by Tags**
- Users can filter recipes by one or more tags
- Multiple tag filtering uses AND logic

**FR-2.8 Quick Recipes Filter**
- Users can filter recipes with ≤30 minutes cook time
- Sorted by cook time ascending

### 3.3 Ingredient Management (FR-3)

**FR-3.1 Global Ingredient Database**
- System maintains normalized global ingredient database
- Prevents duplication and ensures consistency
- Auto-creates ingredients when adding to recipes

**FR-3.2 View Ingredients**
- Users can view global ingredient database
- Search functionality available

### 3.4 Tag Management (FR-4)

**FR-4.1 Create Tag**
- Users can create custom tags (1-50 characters)
- Tags are user-specific

**FR-4.2 List Tags**
- Users can view all their tags
- Sorted alphabetically

**FR-4.3 Update Tag**
- Users can modify tag names

**FR-4.4 Delete Tag**
- Users can remove tags
- Associated recipes updated appropriately

### 3.5 Meal Planning (FR-5)

**FR-5.1 Create Meal Plan**
- Users create weekly meal plans with name and date range
- End date must be after start date

**FR-5.2 Read Meal Plan**
- Users retrieve detailed meal plan information
- Includes all associated meals

**FR-5.3 Update Meal Plan**
- Users modify meal plan details
- Validates existing meals within new date range

**FR-5.4 Delete Meal Plan**
- Users permanently delete meal plans
- Associated meals deleted

**FR-5.5 List Meal Plans**
- Users retrieve paginated list of meal plans
- Sorted by start date (newest first)

**FR-5.6 Get Current Week Meal Plan**
- Quick access to current week's meal plan
- System calculates week boundaries (Monday-Sunday)

**FR-5.7 Calendar View**
- Meal plan displayed in calendar format
- Organized by date and meal type

### 3.6 Meal Management (FR-6)

**FR-6.1 Add Meal to Plan**
- Users add recipes to meal plans for specific dates
- Specify meal type (breakfast, lunch, dinner, snack)
- Set servings for the meal
- Date must be within meal plan range

**FR-6.2 Remove Meal from Plan**
- Users delete meals from meal plans

**FR-6.3 Update Meal**
- Users modify meal details (date, meal type, servings)

**FR-6.4 View Today's Meals**
- Users see all meals scheduled for today
- Includes recipe details

**FR-6.5 View Weekly Meals**
- Users see all meals for current week
- Sorted by date and meal type

### 3.7 Shopping List Generation (FR-7)

**FR-7.1 Generate Shopping List**
- System aggregates ingredients from meal plans
- Scales quantities by meal servings
- Groups by ingredient and unit
- Sums quantities for duplicate ingredients

**Algorithm:**
\`\`\`
for each meal in meal_plan:
  recipe = meal.recipe
  multiplier = meal.servings / recipe.servings
  for each ingredient in recipe:
    scaled_qty = ingredient.quantity * multiplier
    aggregate by (ingredient, unit)
\`\`\`

**FR-7.2 Generate Combined Shopping List**
- System generates shopping lists from multiple meal plans
- Aggregates all ingredients

**FR-7.3 Export Shopping List as CSV**
- Users export shopping lists in CSV format
- Format: Ingredient, Quantity, Unit, Notes

**FR-7.4 Export Combined Shopping List as CSV**
- Users export combined shopping lists from multiple meal plans

---

## 4. Non-Functional Requirements

### 4.1 Performance (NFR-1)

- **Response Time:** API endpoints respond within 2 seconds for 95% of requests
- **Throughput:** System handles ≥100 concurrent users
- **Query Optimization:** All database queries use proper indexing
- **Caching:** Cache hit rate ≥80% for frequently accessed data

### 4.2 Scalability (NFR-2)

- **Horizontal Scaling:** Application designed for multiple servers
- **Database Scaling:** Support PostgreSQL replication and read replicas
- **Stateless Design:** No server-specific session data

### 4.3 Reliability (NFR-3)

- **Availability:** 99.5% uptime target
- **Error Handling:** Graceful error handling with meaningful messages
- **Data Backup:** Daily automated backups
- **Recovery:** RTO of 1 hour maximum

### 4.4 Security (NFR-4)

- **Authentication:** Token-based API authentication
- **Authorization:** Role-based access control (RBAC)
- **Encryption:** HTTPS/TLS 1.2+ for all communications
- **Password Security:** Bcrypt hashing for password storage
- **SQL Injection Prevention:** Parameterized queries via Django ORM
- **CSRF Protection:** CSRF tokens for state-changing operations
- **Rate Limiting:** Maximum 100 requests per minute per user

### 4.5 Usability (NFR-5)

- **User Interface:** Intuitive and responsive design
- **Documentation:** Comprehensive API documentation
- **Error Messages:** Clear and actionable error messages
- **Accessibility:** WCAG 2.1 AA compliance

### 4.6 Maintainability (NFR-6)

- **Code Quality:** PEP 8 style guidelines compliance
- **Documentation:** Inline code comments and docstrings
- **Testing:** Unit and integration test coverage ≥80%
- **Version Control:** Git-based with meaningful commits

### 4.7 Compatibility (NFR-7)

- **Browser Support:** Latest versions of major browsers
- **API Versioning:** Support for multiple API versions
- **Database:** PostgreSQL 12 or higher
- **Python:** Python 3.9 or higher

---

## 5. System Architecture

### 5.1 Layered Architecture

\`\`\`
┌─────────────────────────────────────────┐
│    Presentation Layer (Web/API)         │
├─────────────────────────────────────────┤
│    API Layer (DRF Endpoints)            │
├─────────────────────────────────────────┤
│    Business Logic Layer                 │
│    (Serializers, ViewSets, Filters)     │
├─────────────────────────────────────────┤
│    Data Access Layer (Django ORM)       │
├─────────────────────────────────────────┤
│    Database Layer (PostgreSQL)          │
└─────────────────────────────────────────┘
\`\`\`

### 5.2 Technology Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| Framework | Django | 4.2.7+ |
| API | Django REST Framework | 3.14+ |
| Database | PostgreSQL | 12+ |
| Authentication | DRF Tokens | Built-in |
| Containerization | Docker | 20.10+ |
| Orchestration | Docker Compose | 1.29+ |
| Web Server | Gunicorn | 20.0+ |
| Language | Python | 3.9+ |

---

## 6. Data Requirements

### 6.1 Core Data Models

**User Model (Django Built-in)**
- id, username, email, password, first_name, last_name, is_active, date_joined

**Recipe Model**
- id, user_id, title, description, instructions, servings, cook_time_minutes, created_at, updated_at

**Ingredient Model**
- id, name, created_at

**RecipeIngredient Model (Bridge Table)**
- id, recipe_id, ingredient_id, quantity, unit, note

**Tag Model**
- id, user_id, name, created_at

**MealPlan Model**
- id, user_id, name, start_date, end_date, created_at, updated_at

**Meal Model**
- id, meal_plan_id, recipe_id, date, meal_type, servings

### 6.2 Entity Relationships

\`\`\`
User (1) ──→ (N) Recipe
User (1) ──→ (N) MealPlan
User (1) ──→ (N) Tag
Recipe (1) ──→ (N) RecipeIngredient
Ingredient (1) ──→ (N) RecipeIngredient
Recipe (M) ←──→ (N) Tag
MealPlan (1) ──→ (N) Meal
Recipe (1) ──→ (N) Meal
\`\`\`

### 6.3 Data Validation Rules

**User Data:**
- Username: 3-30 characters, alphanumeric and underscores
- Email: Valid email format, unique
- Password: Min 8 chars, uppercase, lowercase, number, special char

**Recipe Data:**
- Title: 1-200 characters, unique per user
- Servings: Positive integer (1-100)
- Cook time: Non-negative integer (0-1440 minutes)

**Ingredient Data:**
- Quantity: Positive decimal (0.01-9999.99)
- Unit: 1-50 characters (grams, cups, tbsp, pieces, ml, etc.)

**Meal Data:**
- Date: YYYY-MM-DD format, within meal plan range
- Meal type: breakfast, lunch, dinner, or snack
- Servings: Positive integer (1-100)

---

## 7. API Specifications

### 7.1 Authentication Endpoints

\`\`\`
POST /api/auth/register/
POST /api/auth/login/
POST /api/auth/logout/
GET  /api/auth/profile/
PUT  /api/auth/profile/
\`\`\`

### 7.2 Recipe Endpoints

\`\`\`
GET    /api/recipes/                    # List recipes
POST   /api/recipes/                    # Create recipe
GET    /api/recipes/{id}/               # Get recipe
PUT    /api/recipes/{id}/               # Update recipe
DELETE /api/recipes/{id}/               # Delete recipe
GET    /api/recipes/quick/              # Quick recipes (≤30 min)
GET    /api/recipes/?search=query       # Search recipes
GET    /api/recipes/?tags=tag1,tag2     # Filter by tags
\`\`\`

### 7.3 Meal Plan Endpoints

\`\`\`
GET    /api/meal-plans/                 # List meal plans
POST   /api/meal-plans/                 # Create meal plan
GET    /api/meal-plans/{id}/            # Get meal plan
PUT    /api/meal-plans/{id}/            # Update meal plan
DELETE /api/meal-plans/{id}/            # Delete meal plan
GET    /api/meal-plans/current/         # Current week
GET    /api/meal-plans/{id}/calendar/   # Calendar view
\`\`\`

### 7.4 Meal Endpoints

\`\`\`
GET    /api/meals/                      # List meals
POST   /api/meals/                      # Add meal
GET    /api/meals/today/                # Today's meals
DELETE /api/meals/{id}/                 # Remove meal
PUT    /api/meals/{id}/                 # Update meal
\`\`\`

### 7.5 Shopping List Endpoints

\`\`\`
GET  /api/meal-plans/{id}/shopping-list/     # JSON list
GET  /api/meal-plans/{id}/shopping-list-csv/ # CSV export
POST /api/shopping-lists/multiple/           # Multiple plans
\`\`\`

### 7.6 Tag & Ingredient Endpoints

\`\`\`
GET  /api/tags/                         # List tags
POST /api/tags/                         # Create tag
GET  /api/ingredients/                  # List ingredients
\`\`\`

---

## 8. Use Cases

### UC-1: User Registration
**Actor:** End User  
**Flow:** User enters credentials → System validates → Account created → Token generated

### UC-2: Create Recipe
**Actor:** End User  
**Flow:** User enters recipe details → Adds ingredients → Assigns tags → System saves recipe

### UC-3: Plan Weekly Meals
**Actor:** End User  
**Flow:** User creates meal plan → Selects recipes for each day → System validates dates → Plan saved

### UC-4: Generate Shopping List
**Actor:** End User  
**Flow:** User selects meal plan → System aggregates ingredients → Scales by servings → Exports CSV

### UC-5: Search Recipes
**Actor:** End User  
**Flow:** User enters search query → System filters recipes → Results displayed → User selects recipe

---

## 9. Constraints and Assumptions

### 9.1 Technical Constraints
- Must use Django 4.2.7+
- PostgreSQL required (no SQLite in production)
- Docker containerization required
- RESTful API architecture

### 9.2 Business Constraints
- Project completion within academic semester
- Limited to open-source and free tools
- Single developer or small team
- Community-based support only

### 9.3 Regulatory Constraints
- GDPR compliance for user data
- WCAG 2.1 AA accessibility compliance
- OWASP Top 10 security guidelines

### 9.4 Assumptions
- Users have valid email addresses
- Users understand meal planning concepts
- Database backups performed externally
- Network connectivity is stable
- System clock synchronized across servers

---

## 10. Risk Analysis

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|-----------|
| Database performance degradation | Medium | High | Indexing, query optimization, caching |
| Security vulnerabilities | Low | Critical | Security audits, OWASP compliance |
| Data loss | Low | Critical | Automated backups, disaster recovery |
| Scalability issues | Medium | High | Load testing, horizontal scaling |
| Deployment failures | Medium | High | CI/CD pipeline, rollback procedures |

---

## 11. Testing Requirements

### 11.1 Testing Strategy (Pyramid Approach)

- **Unit Tests (60%):** Individual functions and methods, ≥80% coverage
- **Integration Tests (30%):** Multiple components, ≥70% coverage
- **End-to-End Tests (10%):** Complete user workflows

### 11.2 Test Categories

- Model validation tests
- Serializer validation tests
- API endpoint tests
- Permission enforcement tests
- Shopping list aggregation tests
- Search and filtering tests
- Authentication flow tests

### 11.3 Performance Testing

- Response time: <2 seconds for 95% of requests
- Throughput: ≥100 concurrent users
- Database query time: <500ms

### 11.4 Security Testing

- OWASP Top 10 vulnerability scanning
- SQL injection testing
- XSS vulnerability testing
- CSRF protection testing
- Authentication bypass testing

---

## 12. Future Enhancements

### Phase 2 (6-12 months)
- Nutritional information tracking
- Dietary restrictions support
- Recipe ratings and reviews
- Social features (sharing, following)
- Mobile applications

### Phase 3 (12-24 months)
- AI-based recipe recommendations
- Grocery store integration
- Meal prep guides with videos
- Nutrition planning and optimization
- Multi-language support

### Phase 4 (24+ months)
- Voice commands
- Augmented reality features
- IoT device integration
- Blockchain-based recipe sharing

---

## 13. Glossary

| Term | Definition |
|------|-----------|
| API | Application Programming Interface |
| Authentication | Process of verifying user identity |
| Authorization | Process of determining user permissions |
| CRUD | Create, Read, Update, Delete operations |
| CSV | Comma-Separated Values file format |
| DRF | Django REST Framework |
| Entity | Object or concept in database |
| Foreign Key | Database field referencing another table |
| HTTP/HTTPS | HyperText Transfer Protocol (Secure) |
| JSON | JavaScript Object Notation |
| ORM | Object-Relational Mapping |
| REST | Representational State Transfer |
| Token | Authentication credential |
| WCAG | Web Content Accessibility Guidelines |

---

## 14. References

- [Django Official Documentation](https://docs.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Docker Documentation](https://docs.docker.com/)
- [REST API Best Practices](https://restfulapi.net/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [PEP 8 Python Style Guide](https://www.python.org/dev/peps/pep-0008/)

---

## 15. Document Approval

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Project Manager | _________________ | __________ | _________________ |
| Technical Lead | _________________ | __________ | _________________ |
| Instructor | _________________ | __________ | _________________ |

---

## 16. Document History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-01-15 | Initial | Initial SRS document |
| 2.0 | 2025-01-15 | Revision | University-level detailed SRS |
| 3.0 | 2025-01-15 | Optimization | Optimized for 2800-3000 word range |

---

**End of Software Requirements Specification Document**

*This SRS document is suitable for university submission with comprehensive coverage of all essential sections while maintaining academic rigor within the specified word count.*
