# MealPlanner Local Development Setup Guide

This guide will help you run the MealPlanner project locally on Windows using SQLite as the database.

## Prerequisites

Before starting, ensure you have the following installed:

1. **Python** (3.9 or higher)
   - Download from: https://www.python.org/downloads/
   - During installation, check the box "Add Python to PATH"
   - Verify installation: Open Command Prompt and run `python --version`

2. **Node.js** (16 or higher)
   - Download from: https://nodejs.org/
   - Choose the LTS version
   - Verify installation: Open Command Prompt and run `node --version` and `npm --version`

3. **Git** (Optional but recommended)
   - Download from: https://git-scm.com/
   - Verify installation: Open Command Prompt and run `git --version`

4. **Visual Studio Code**
   - Download from: https://code.visualstudio.com/

---

## Step 1: Extract and Open Project

1. Extract the downloaded ZIP file to a location of your choice (e.g., `C:\Projects\MealPlanner`)
2. Open Command Prompt (Win + R, type `cmd`, press Enter)
3. Navigate to the project directory:
   \`\`\`bash
   cd C:\Projects\MealPlanner
   \`\`\`
   (Replace the path with your actual project path)

4. Open the project in VSCode:
   \`\`\`bash
   code .
   \`\`\`

---

## Step 2: Set Up the Django Backend

### 2.1 Create a Python Virtual Environment

In the VSCode terminal (or Command Prompt), run:

\`\`\`bash
python -m venv venv
\`\`\`

This creates a virtual environment folder named `venv`.

### 2.2 Activate the Virtual Environment

**On Windows:**
\`\`\`bash
venv\Scripts\activate
\`\`\`

You should see `(venv)` at the beginning of your terminal prompt, indicating the virtual environment is active.

### 2.3 Install Python Dependencies

\`\`\`bash
pip install -r requirements.txt
\`\`\`

This installs all required Python packages including Django, Django REST Framework, and CORS headers.

**Optional:** If you want to remove PostgreSQL dependency, update `requirements.txt` by removing the line `psycopg2-binary==2.9.7` since we're using SQLite.

### 2.4 Run Database Migrations

\`\`\`bash
python manage.py migrate
\`\`\`

This creates the SQLite database (`db.sqlite3`) and sets up all tables.

### 2.5 Create a Superuser (Admin Account)

\`\`\`bash
python manage.py createsuperuser
\`\`\`

Follow the prompts:
- Username: Enter a username (e.g., `admin`)
- Email: Enter an email (e.g., `admin@example.com`)
- Password: Enter a password (you'll need to enter it twice)

**Example:**
\`\`\`
Username: admin
Email: admin@example.com
Password: ***** (won't display)
Password (again): ***** (won't display)
Superuser created successfully.
\`\`\`

### 2.6 Start the Django Backend Server

\`\`\`bash
python manage.py runserver
\`\`\`

You should see output like:
\`\`\`
Starting development server at http://127.0.0.1:8000/
Quit the server with CTRL-BREAK.
\`\`\`

Keep this terminal window open. The backend is now running at `http://localhost:8000`

---

## Step 3: Set Up the Next.js Frontend

Open a **new** terminal/Command Prompt window (keep the Django server running in the first one):

### 3.1 Navigate to Project Root

\`\`\`bash
cd C:\Projects\MealPlanner
\`\`\`

### 3.2 Install Frontend Dependencies

\`\`\`bash
npm install
\`\`\`

This installs all Node.js packages required for the Next.js frontend. This may take a few minutes.

**Alternative:** If you prefer using pnpm (faster):
\`\`\`bash
npm install -g pnpm
pnpm install
\`\`\`

### 3.3 Set Environment Variables

Create a `.env.local` file in the project root:

**On Windows (using Command Prompt):**
\`\`\`bash
echo. > .env.local
\`\`\`

Then open `.env.local` in VSCode and add:
\`\`\`
NEXT_PUBLIC_API_URL=http://localhost:8000
\`\`\`

This tells the frontend where to find the backend API.

### 3.4 Start the Next.js Frontend Server

\`\`\`bash
npm run dev
\`\`\`

You should see output like:
\`\`\`
> my-v0-project@0.1.0 dev
> next dev

▲ Next.js 14.2.25
- Local:        http://localhost:3000
\`\`\`

The frontend is now running at `http://localhost:3000`

---

## Step 4: Access the Application

1. Open your web browser
2. Navigate to: `http://localhost:3000`
3. You should see the MealPlanner login page

### First Time Login:

1. Click "Sign Up" to create a new account
2. Enter:
   - Email: Your email address
   - Password: Your password
3. Click "Register"
4. You'll be redirected to the login page
5. Log in with your credentials
6. You're now in the dashboard!

---

## Step 5: Access Django Admin

1. Navigate to: `http://localhost:8000/admin`
2. Log in with the superuser credentials you created in Step 2.5
3. You can manage recipes, meal plans, and other data from here

---

## Useful Commands

### Django Commands (Run in terminal with virtual environment active)

\`\`\`bash
# Run migrations
python manage.py migrate

# Create a new migration
python manage.py makemigrations

# Create superuser
python manage.py createsuperuser

# Run the development server
python manage.py runserver

# Run tests
python manage.py test

# Collect static files
python manage.py collectstatic

# Open Django shell
python manage.py shell
\`\`\`

### Next.js Commands (Run in a separate terminal)

\`\`\`bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
\`\`\`

---

## Stopping the Servers

### To Stop the Backend:
1. Go to the terminal running the Django server
2. Press `Ctrl + C`

### To Stop the Frontend:
1. Go to the terminal running the Next.js server
2. Press `Ctrl + C`

---

## Troubleshooting

### Issue: "Python command not found"
- **Solution:** Python is not in your system PATH. Reinstall Python and make sure to check "Add Python to PATH" during installation.

### Issue: `ModuleNotFoundError: No module named 'django'`
- **Solution:** Make sure your virtual environment is activated. You should see `(venv)` in your terminal prompt.
- Run: `pip install -r requirements.txt` again

### Issue: "Port 8000 is already in use"
- **Solution:** Either close the other application using port 8000 or run:
  \`\`\`bash
  python manage.py runserver 8001
  \`\`\`

### Issue: "Port 3000 is already in use"
- **Solution:** Either close the other application using port 3000 or run:
  \`\`\`bash
  npm run dev -- -p 3001
  \`\`\`

### Issue: Frontend can't connect to backend
- **Solution:** Make sure:
  1. Django server is running at `http://localhost:8000`
  2. `.env.local` contains `NEXT_PUBLIC_API_URL=http://localhost:8000`
  3. CORS is properly configured (it should be by default)

### Issue: Database file is missing
- **Solution:** Run `python manage.py migrate` to create the database

### Issue: No data in Django admin
- **Solution:** Run migrations first: `python manage.py migrate`

---

## Project Structure

\`\`\`
MealPlanner/
├── app/                          # Next.js app directory
│   ├── dashboard/               # Dashboard pages
│   ├── recipes/                 # Recipe pages
│   ├── meals/                   # Meal plan pages
│   ├── login/                   # Login page
│   ├── register/                # Register page
│   └── page.tsx                 # Home page
├── components/                  # Reusable React components
├── lib/                         # Utility functions and API calls
├── recipes/                     # Django recipes app
├── meal_plans/                  # Django meal plans app
├── mealplanner/                 # Django project settings
├── manage.py                    # Django management script
├── package.json                 # Node.js dependencies
├── requirements.txt             # Python dependencies
├── db.sqlite3                   # SQLite database (created after migration)
└── venv/                        # Python virtual environment
\`\`\`

---

## Next Steps

After successfully running the project:

1. Create some recipes from the dashboard
2. Create meal plans and add recipes to specific dates
3. Generate shopping lists
4. Explore the nutrition tracking features
5. Share recipes with friends using the sharing feature
6. Mark favorite recipes

---

## Additional Resources

- **Django Documentation:** https://docs.djangoproject.com/
- **Next.js Documentation:** https://nextjs.org/docs
- **Django REST Framework:** https://www.django-rest-framework.org/
- **SQLite Documentation:** https://www.sqlite.org/docs.html

---

## Need Help?

If you encounter any issues:

1. Check the troubleshooting section above
2. Review the terminal output for error messages
3. Make sure all prerequisites are installed
4. Verify that both servers are running on the correct ports
5. Check that `.env.local` is properly configured

Good luck with your MealPlanner project!
\`\`\`

```text file=".env.local"
NEXT_PUBLIC_API_URL=http://localhost:8000
