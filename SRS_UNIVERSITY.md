# SOFTWARE REQUIREMENT SPECIFICATIONS

## MealPlanner Django Application

---

### Project Report: INT 220
**(August-November 2024)**

**MealPlanner - Intelligent Meal Planning System**

**Submitted by:**
- Student Name
- Registration Number: [Your Registration Number]
- School of Computer Science and Engineering
- Lovely Professional University
- Phagwara, India

**Submitted to:**
- [Professor Name]
- Assistant Professor
- School of Computer Science and Engineering
- Lovely Professional University
- Phagwara, India

**Prepared for:**
- Continuous Assessment 3
- Autumn Term

---

## DECLARATION

We hereby declare that the project work entitled **MealPlanner - Intelligent Meal Planning System** is an authentic record of our own work carried out as requirements of Project for the award of B.Tech degree in Computer Science and Engineering from Lovely Professional University, Phagwara, under the guidance of [Professor Name], during August to November 2024. All the information furnished in this project report is based on our own intensive work and is genuine.

**Name of Student:** [Your Name]
**Registration Number:** [Your Registration Number]

**Signature of Student:** ___________________

**Date:** [Date]

---

## CERTIFICATE

This is to certify that the declaration statement made by the student is correct to the best of my knowledge and belief. They have completed this Project under my guidance and supervision. The present work is the result of their original investigation, effort and study. No part of the work has ever been submitted for any other degree at any University. The Project is fit for the submission and partial fulfillment of the conditions for the award of B.Tech degree in Computer Science and Engineering from Lovely Professional University, Phagwara.

**Signature and Name of the Staff**
School of Computer Science and Engineering
Lovely Professional University
Phagwara, Punjab

---

## TABLE OF CONTENTS

1. INTRODUCTION
   - 1.1 Purpose
   - 1.2 Scope
   - 1.3 Definitions, Acronyms, and Abbreviations
   - 1.4 Overview

2. GENERAL DESCRIPTION
   - 2.1 Product Perspective
   - 2.2 Product Functions
   - 2.3 User Characteristics
   - 2.4 General Constraints
   - 2.5 Assumptions and Dependencies

3. SPECIFIC REQUIREMENTS
   - 3.1 External Interface Requirements
   - 3.2 Functional Requirements
   - 3.3 Non-Functional Requirements
   - 3.4 Design Constraints
   - 3.5 Django and PostgreSQL Features

4. SCREENSHOTS OF WEBSITE
5. SCREENSHOTS OF CODE
6. SCREENSHOTS OF DATABASE CONNECTION
7. GITHUB LINK
8. APPENDICES

---

# 1. INTRODUCTION

## 1.1 Purpose

The MealPlanner application is an intelligent meal planning system designed to revolutionize how users organize their weekly meals, manage recipes, and generate shopping lists. This Software Requirements Specification (SRS) document outlines the comprehensive functionalities required to establish MealPlanner as a comprehensive solution for meal planning, recipe management, and grocery shopping optimization. The document details the features necessary to provide users with an intuitive platform for organizing meals, tracking ingredients, and streamlining their shopping experience. The primary objective is to create a user-centric application that reduces meal planning complexity, minimizes food waste, and optimizes grocery shopping efficiency through intelligent ingredient aggregation and automated list generation.

## 1.2 Scope

### 1.2.1 Name
**MealPlanner - Intelligent Meal Planning System**

### 1.2.2 Description

The MealPlanner software product is a comprehensive web-based platform designed to facilitate meal planning, recipe management, and automated shopping list generation. The application provides users with a centralized hub for organizing their culinary activities, managing ingredient inventories, and optimizing their grocery shopping experience. Key features include:

- A robust recipe management system allowing users to create, store, and organize recipes with detailed ingredient information
- An intelligent meal planning interface enabling users to schedule meals for specific dates within weekly or monthly planning cycles
- Automated shopping list generation that intelligently aggregates ingredients from multiple recipes, scales quantities based on servings, and handles unit conversions
- A normalized ingredient database preventing duplication and ensuring consistency across the platform
- User authentication and authorization mechanisms ensuring data privacy and security
- RESTful API endpoints enabling seamless integration with frontend applications
- Django admin interface for administrative data management and system monitoring

### 1.2.3 Application

The MealPlanner application serves multiple critical functions:

- **Meal Organization:** Provides a convenient and user-friendly platform for planning weekly and monthly meals, enabling users to organize their dietary intake systematically
- **Recipe Management:** Enables users to create personalized recipe collections with detailed ingredient information, preparation instructions, and nutritional data
- **Shopping Optimization:** Automatically generates shopping lists from meal plans with intelligent ingredient aggregation, reducing redundancy and optimizing grocery shopping efficiency
- **Data Security:** Implements secure user authentication and data privacy protection mechanisms ensuring user information remains confidential
- **Multi-user Support:** Supports multiple users with isolated, personalized meal planning experiences, allowing families or groups to maintain separate meal plans
- **Accessibility:** Provides both API endpoints for frontend integration and a web-based interface for direct user interaction

### 1.2.4 Consistency

This scope aligns with higher-level specifications, including the System Requirements Specification, ensuring coherence across all project documentation and maintaining consistency with institutional standards.

## 1.3 Definitions, Acronyms, and Abbreviations

| Term | Definition |
|------|-----------|
| **MealPlanner** | The intelligent meal planning application developed for this project |
| **SRS** | Software Requirements Specification document outlining system requirements |
| **API** | Application Programming Interface enabling system-to-system communication |
| **REST** | Representational State Transfer architectural style for web services |
| **DRF** | Django REST Framework providing tools for building REST APIs |
| **DBMS** | Database Management System for data storage and retrieval |
| **HTTPS** | Hypertext Transfer Protocol Secure for encrypted communication |
| **JWT** | JSON Web Token for stateless authentication |
| **CRUD** | Create, Read, Update, Delete operations on database records |
| **PostgreSQL** | Advanced open-source relational database management system |
| **Docker** | Containerization platform for consistent application deployment |
| **ORM** | Object-Relational Mapping for database abstraction |
| **Serializer** | DRF component for data validation and transformation |
| **ViewSet** | DRF component providing CRUD operations for API endpoints |

## 1.4 Overview

This Software Requirements Specification (SRS) document provides a comprehensive outline of the requirements for the MealPlanner application. It details the functionalities, features, objectives, and technical specifications of the software product. The document is structured to provide stakeholders, developers, and evaluators with a complete understanding of system requirements, design constraints, and implementation details. The SRS is organized into multiple sections covering introduction, general description, specific requirements, interface specifications, and technical implementation details, ensuring comprehensive coverage of all aspects of the MealPlanner system.

---

# 2. GENERAL DESCRIPTION

## 2.1 Product Perspective

The MealPlanner application is an independent, cloud-based platform dedicated to providing comprehensive meal planning and recipe management services. It operates as a standalone system with potential integrations for payment processing, email notifications, and analytics services. The platform is designed to be scalable, secure, and accessible across multiple devices and platforms. The application follows a microservices-oriented architecture where the backend API operates independently from frontend implementations, allowing flexibility in frontend technology choices. The system is containerized using Docker, enabling consistent deployment across different environments and facilitating horizontal scaling to accommodate growing user bases.

## 2.2 Product Functions

The MealPlanner software will perform the following functions:

| Function | Description |
|----------|-------------|
| **User Authentication** | Secure login and registration with token-based API authentication, password hashing, and session management |
| **Recipe Management** | Create, read, update, and delete recipes with detailed ingredient information, preparation instructions, and metadata |
| **Ingredient Database** | Maintain a normalized, global ingredient database with unit conversions and standardized measurements |
| **Meal Planning** | Create weekly meal plans and assign recipes to specific dates with flexible scheduling capabilities |
| **Shopping List Generation** | Automatically aggregate ingredients from meal plans with quantity calculations and unit conversions |
| **Tag System** | Organize recipes using user-defined tags for easy categorization and filtering |
| **Search and Filtering** | Advanced search capabilities for recipes by name, ingredients, tags, and preparation time |
| **CSV Export** | Export shopping lists in CSV format for offline access and printing |
| **Data Persistence** | Reliable data storage with backup mechanisms ensuring data integrity |
| **Error Handling** | Comprehensive error handling with meaningful error messages and validation feedback |

## 2.3 User Characteristics

The users of MealPlanner vary widely in age, dietary preferences, and technological proficiency. They include busy professionals seeking meal planning convenience, health-conscious individuals managing dietary requirements, families coordinating meal schedules, and individuals with specific dietary restrictions. Users seek convenience in meal planning and grocery shopping, expecting intuitive interfaces requiring minimal training. The platform must accommodate users with diverse needs, from tech-savvy individuals comfortable with APIs to non-technical users preferring graphical interfaces. The application must support multiple user roles including regular users managing personal meal plans and administrators managing system-wide configurations.

## 2.4 General Constraints

The development of MealPlanner is subject to several constraints:

- **Compliance:** System must comply with data privacy regulations (GDPR, CCPA) and industry standards for data protection
- **Technology:** Development constrained by chosen tech stack (Django 4.2, PostgreSQL, Docker, DRF)
- **Timeframe:** Development must adhere to predetermined project deadlines and academic calendar
- **Resources:** Limited by available development team, infrastructure, and budget constraints
- **Scalability:** System must handle growing user base and transaction volume without performance degradation
- **Browser Compatibility:** Must support modern web browsers (Chrome, Firefox, Safari, Edge)
- **Network Dependency:** Requires stable internet connectivity for optimal functionality

## 2.5 Assumptions and Dependencies

The MealPlanner application operates under the following assumptions and dependencies:

- **User Connectivity:** Users have stable internet connectivity for accessing the application
- **Browser Support:** Modern web browsers are available and properly configured
- **Database Availability:** PostgreSQL database is accessible and properly configured
- **Email Services:** Email service is available for notifications and password recovery
- **Third-party Services:** Third-party payment gateways are compatible with the system
- **User Knowledge:** Users understand basic meal planning concepts and cooking terminology
- **Data Accuracy:** Users provide accurate ingredient and recipe information
- **System Maintenance:** Regular system maintenance and updates are performed
- **Security Infrastructure:** SSL/TLS certificates are properly installed and maintained

---

# 3. SPECIFIC REQUIREMENTS

## 3.1 External Interface Requirements

### 3.1.1 User Interfaces
- **RESTful API Endpoints:** Comprehensive API endpoints for frontend consumption with JSON request/response format
- **Django Admin Interface:** Administrative interface for managing users, recipes, ingredients, and system configuration
- **Web-based Authentication:** Login and registration interface with form validation and error handling
- **API Documentation:** Interactive API documentation using Django REST Framework's browsable API

### 3.1.2 Hardware Interfaces
No specific hardware interfaces are required; the application operates as a web-based platform accessible through standard computing devices.

### 3.1.3 Software Interfaces
- **Email Services:** Integration with email services for user notifications and password recovery
- **Payment Gateways:** Optional integration with payment gateways for premium features
- **Analytics Services:** Integration with analytics platforms for usage tracking and monitoring
- **Cloud Storage:** Optional integration with cloud storage for backup and archival

### 3.1.4 Communications Interfaces
- **HTTPS Protocol:** All communications encrypted using HTTPS protocol for security
- **JSON Format:** API requests and responses formatted in JSON for standardization
- **Token Authentication:** Token-based authentication for API access with JWT support
- **CORS Configuration:** Proper CORS headers for cross-origin requests from frontend applications

## 3.2 Functional Requirements

| ID | Requirement | Description | Priority |
|----|-------------|-------------|----------|
| **FR-1** | User Registration | Users can create accounts with email and password | High |
| **FR-2** | User Authentication | Secure login with token-based authentication | High |
| **FR-3** | Recipe Creation | Users can create recipes with ingredients and instructions | High |
| **FR-4** | Recipe Management | Users can update, delete, and view their recipes | High |
| **FR-5** | Ingredient Database | Maintain normalized ingredient database | High |
| **FR-6** | Meal Plan Creation | Users can create weekly meal plans | High |
| **FR-7** | Meal Assignment | Users can assign recipes to specific dates | High |
| **FR-8** | Shopping List Generation | Automatic shopping list generation from meal plans | High |
| **FR-9** | Tag System | Users can organize recipes with tags | Medium |
| **FR-10** | Search Functionality | Advanced search and filtering capabilities | Medium |
| **FR-11** | CSV Export | Export shopping lists as CSV files | Medium |

## 3.3 Non-Functional Requirements

### 3.3.1 Performance
- 95% of API requests shall complete within 500ms response time
- Shopping list generation for 20+ recipes shall complete within 2 seconds
- System shall support minimum 1000 concurrent users without degradation
- Database queries shall be optimized using indexes and query optimization

### 3.3.2 Reliability
- Mean Time Between Failures (MTBF) of at least 30 days
- System failure probability during peak hours ≤ 0.01%
- Automatic error recovery mechanisms for transient failures

### 3.3.3 Availability
- Minimum uptime of 99.9% per month
- Scheduled maintenance downtime ≤ 1 hour per month with advance notification
- Redundant systems for critical components

### 3.3.4 Security
- All user data encrypted using SSL/TLS protocols during transmission
- Password hashing using bcrypt or similar industry-standard algorithms
- Regular security audits and vulnerability assessments
- Row-level security for data isolation between users
- Protection against common vulnerabilities (SQL injection, XSS, CSRF)

### 3.3.5 Usability
- Intuitive user interface requiring minimal training
- Mobile-responsive design for all screen sizes
- Accessibility compliance (WCAG 2.1 Level AA)
- Clear error messages and user guidance

## 3.4 Design Constraints

1. **Compliance Standards:** Must adhere to e-commerce and data privacy regulations including GDPR and CCPA
2. **Technology Stack:** Django 4.2, PostgreSQL, Docker, Django REST Framework, Python 3.9+
3. **Hosting Environment:** Cloud-based infrastructure with auto-scaling capabilities
4. **Third-party Integrations:** Compatible with standard payment and email services
5. **Code Standards:** Follow PEP 8 Python style guidelines and Django best practices

## 3.5 Django and PostgreSQL Features

### 3.5.1 Django ORM Implementation
- Models for User, Recipe, Ingredient, MealPlan, and Meal entities with proper relationships
- Automatic database schema generation and migrations using Django migrations
- Query optimization with select_related and prefetch_related for performance
- Model validation and constraints ensuring data integrity

### 3.5.2 Django REST Framework
- Serializers for comprehensive data validation and transformation
- ViewSets providing CRUD operations for all API endpoints
- Token authentication for secure API access
- Pagination and filtering capabilities for large datasets
- Permission classes for endpoint protection and authorization

### 3.5.3 PostgreSQL Features
- Normalized database schema preventing data redundancy
- Foreign key relationships ensuring referential integrity
- Indexes on frequently queried columns for performance optimization
- JSON field support for flexible data storage
- Transaction support for data consistency

### 3.5.4 Authentication and Authorization
- Django's built-in user authentication system with password hashing
- Token-based API authentication for stateless operations
- Permission classes for endpoint protection
- User data isolation through query filtering

### 3.5.5 Database Design
- **Users Table:** user_id, username, email, password_hash, created_at, updated_at
- **Recipes Table:** recipe_id, user_id, name, description, prep_time, servings, created_at
- **Ingredients Table:** ingredient_id, name, unit_type (global, normalized)
- **RecipeIngredient Table:** recipe_id, ingredient_id, quantity, unit, notes
- **MealPlans Table:** meal_plan_id, user_id, start_date, end_date, created_at
- **Meals Table:** meal_id, meal_plan_id, recipe_id, meal_date, meal_type

---

# 4. SCREENSHOTS OF WEBSITE

[API Root Endpoint] - http://localhost:8000/api/
[Admin Interface] - http://localhost:8000/admin/
[Login Interface] - http://localhost:8000/accounts/login/

---

# 5. SCREENSHOTS OF CODE

Django Models, Serializers, and ViewSets implementation demonstrating ORM usage and API structure.

---

# 6. SCREENSHOTS OF DATABASE CONNECTION

PostgreSQL connection configuration with active database tables and relationships.

---

# 7. GITHUB LINK

**Repository:** https://github.com/[username]/mealplanner

---

# 8. APPENDICES

## A.1 Conceptual Design and Scope Documents

System architecture, database schema designs, API endpoint specifications, and data flow diagrams.

## A.2 Meeting Minutes

Initial requirements meeting, design review meeting, and development progress meeting records.

---

**Document Version:** 1.0
**Last Updated:** [Date]
**Status:** Final Submission
