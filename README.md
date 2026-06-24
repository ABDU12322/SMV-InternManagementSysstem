# 🎓 Intern Management Portal

A comprehensive full-stack web application for managing interns and their assigned tasks with JWT authentication.

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Database Setup](#-database-setup)
- [Running the Application](#-running-the-application)
- [API Endpoints](#-api-endpoints)
- [Project Structure](#-project-structure)
- [Usage Guide](#-usage-guide)
- [Troubleshooting](#-troubleshooting)

---

## ✨ Features

- **JWT Authentication**: Secure admin login system with token-based authentication
- **Intern Management**: Add, edit, delete, view, and filter interns with full CRUD operations
- **Task Management**: Create, assign, and track tasks with status updates
- **Attendance Tracking**: Mark and track intern attendance with automatic counting
- **Dashboard**: View key statistics (total interns, tasks, completed/pending)
- **Search & Filter**: 
  - Search interns by name or email
  - Filter interns by department
  - Filter tasks by status (pending, in_progress, completed)
- **Task Status Tracking**: Monitor task progress with three status levels
- **Form Validation**: Both frontend and backend validation for data integrity
- **Responsive Design**: Mobile-friendly interface with Bootstrap
- **Error Handling**: Comprehensive error messages and user feedback
- **Role-Based**: Admin-only access with protected routes

---

## 🛠 Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework and routing
- **PostgreSQL** - Relational database
- **JWT (jsonwebtoken)** - Token-based authentication
- **bcryptjs** - Secure password hashing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React 18.2** - UI library and component-based architecture
- **React Router 6.14** - Navigation and routing
- **Bootstrap 5.3** - Responsive UI components and styling
- **Axios 1.5** - HTTP client for API requests
- **CSS3** - Custom styling and animations

---

## 🚀 Quick Start (5 Minutes)

### Prerequisites
- Node.js (v14+)
- PostgreSQL (v12+)
- npm or yarn
- Git (optional)

### Step 1: Extract Project
```bash
cd SMV-WebAssignment
```

### Step 2: Backend Setup
```bash
cd backend
npm install
```

### Step 3: Frontend Setup
```bash
cd ../frontend
npm install
```

### Step 4: Setup Database
```bash
# Create database
psql -U postgres -c "CREATE DATABASE intern_management;"

# Run schema (from project root)
psql -U postgres -d intern_management -f backend/database.sql
```

### Step 5: Configure Backend
Create `backend/.env`:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=intern_management
DB_USER=postgres
DB_PASSWORD=your_postgres_password
PORT=5000
NODE_ENV=development
JWT_SECRET=generate_random_key_here
JWT_EXPIRE=7d
```

**Generate JWT_SECRET:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Step 6: Create Admin User
```bash
cd backend
node create-admin.js
```

### Step 7: Run Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### Step 8: Access Application
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`
- Login with admin credentials

---

## 📥 Detailed Installation

### 1. Install PostgreSQL

#### Windows
1. Download from: https://www.postgresql.org/download/windows/
2. Run installer
3. Set password during installation
4. Note the port (default: 5432)

#### Linux
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo service postgresql start
```

#### Mac
```bash
brew install postgresql
brew services start postgresql
```

### 2. Create Database

```bash
# Connect to PostgreSQL
psql -U postgres

# In psql prompt, create database
CREATE DATABASE intern_management;

# Exit psql
\q
```

### 3. Load Database Schema

```bash
# From project root
psql -U postgres -d intern_management -f backend/database.sql
```

### 4. Verify Database

```bash
psql -U postgres -d intern_management
\dt
```

You should see 3 tables: `admin_users`, `interns`, `tasks`

---

## ⚙️ Configuration

### Backend .env File

Create `backend/.env`:

```env
# PostgreSQL Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=intern_management
DB_USER=postgres
DB_PASSWORD=your_postgres_password

# Express Server Configuration
PORT=5000
NODE_ENV=development

# JWT Authentication Configuration
JWT_SECRET=a7f9e3c8d5b2f4a1e6c9d2f5a8b1e4c7d0a3f6b9c2e5f8a1d4g7h0j3k6l9
JWT_EXPIRE=7d
```

### Environment Variables Reference

| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| DB_HOST | PostgreSQL server host | localhost | Yes |
| DB_PORT | PostgreSQL server port | 5432 | Yes |
| DB_NAME | Database name | intern_management | Yes |
| DB_USER | Database user | postgres | Yes |
| DB_PASSWORD | Database password | your_password | Yes |
| PORT | Express server port | 5000 | Yes |
| NODE_ENV | Environment | development | Yes |
| JWT_SECRET | Token signing secret | (64 char string) | Yes |
| JWT_EXPIRE | Token expiration time | 7d | Yes |

---

## 🗄️ Database Schema

### Tables and Fields

#### admin_users Table
Stores admin user credentials for authentication
```sql
id              INTEGER PRIMARY KEY
username        VARCHAR(255) UNIQUE NOT NULL
password        VARCHAR(255) NOT NULL (HASHED)
email           VARCHAR(255) UNIQUE NOT NULL
created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
```

#### interns Table
Stores intern information
```sql
id              INTEGER PRIMARY KEY
name            VARCHAR(255) NOT NULL
email           VARCHAR(255) UNIQUE NOT NULL
department      VARCHAR(100) NOT NULL
joining_date    DATE NOT NULL
attendance_count INTEGER DEFAULT 0
created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
```

#### tasks Table
Stores task information linked to interns
```sql
id              INTEGER PRIMARY KEY
intern_id       INTEGER NOT NULL FOREIGN KEY
title           VARCHAR(255) NOT NULL
description     TEXT
status          VARCHAR(50) ('pending'|'in_progress'|'completed')
created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
```

### Database Indexes
- `idx_interns_department` - Fast department filtering
- `idx_interns_email` - Email uniqueness check
- `idx_tasks_intern_id` - Task lookup by intern
- `idx_tasks_status` - Task filtering by status
- `idx_admin_username` - Username lookup

---

## 🏃 Running the Application

### Development Mode

**Backend (Terminal 1):**
```bash
cd backend
npm run dev
```
- Runs with nodemon for auto-restart
- Server: `http://localhost:5000`

**Frontend (Terminal 2):**
```bash
cd frontend
npm start
```
- Runs with live reload
- Client: `http://localhost:3000`

### Production Mode

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

---

## 📚 API Endpoints (17 Total)

Base URL: `http://localhost:5000/api`

**Authentication Header (required for all endpoints except login/register):**
```
Authorization: Bearer <your_jwt_token>
```

### Authentication Endpoints (2)

#### POST /api/auth/login
Admin login to get JWT token
```json
Request:
{
  "username": "admin",
  "password": "admin"
}

Response (200 OK):
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@example.com"
  }
}
```

#### POST /api/auth/register
Create new admin user
```json
Request:
{
  "username": "newadmin",
  "password": "password123",
  "email": "newadmin@example.com"
}

Response (201 Created):
{
  "message": "Admin user created successfully",
  "user": {
    "id": 2,
    "username": "newadmin",
    "email": "newadmin@example.com"
  }
}
```

### Interns Endpoints (7)

#### GET /api/interns
Get all interns with optional filtering
```
Query Parameters:
- department (optional): Filter by department
- search (optional): Search by name or email

Response (200 OK):
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "department": "IT",
    "joining_date": "2024-01-15",
    "attendance_count": 5,
    "created_at": "2024-01-15T10:00:00Z",
    "updated_at": "2024-01-20T10:00:00Z"
  }
]
```

#### GET /api/interns/:id
Get single intern with associated tasks
```
Response (200 OK):
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "department": "IT",
  "joining_date": "2024-01-15",
  "attendance_count": 5,
  "created_at": "2024-01-15T10:00:00Z",
  "updated_at": "2024-01-20T10:00:00Z",
  "tasks": [
    {
      "id": 1,
      "intern_id": 1,
      "title": "Project Setup",
      "description": "Setup project environment",
      "status": "completed",
      "created_at": "2024-01-16T10:00:00Z"
    }
  ]
}
```

#### POST /api/interns
Create new intern
```json
Request:
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "department": "HR",
  "joining_date": "2024-02-01"
}

Response (201 Created):
{
  "message": "Intern created successfully",
  "intern": {
    "id": 2,
    "name": "Jane Smith",
    "email": "jane@example.com",
    "department": "HR",
    "joining_date": "2024-02-01",
    "attendance_count": 0,
    "created_at": "2024-02-01T10:00:00Z"
  }
}
```

#### PUT /api/interns/:id
Update intern details
```json
Request:
{
  "name": "Jane Smith Updated",
  "email": "jane.updated@example.com",
  "department": "IT",
  "joining_date": "2024-02-01"
}

Response (200 OK):
{
  "message": "Intern updated successfully",
  "intern": { /* updated intern object */ }
}
```

#### DELETE /api/interns/:id
Delete intern (cascades to tasks)
```
Response (200 OK):
{
  "message": "Intern deleted successfully",
  "intern": { /* deleted intern object */ }
}
```

#### POST /api/interns/:id/attendance
Mark attendance (increments counter)
```
Response (200 OK):
{
  "message": "Attendance marked successfully",
  "intern": {
    "id": 1,
    "name": "John Doe",
    "attendance_count": 6,
    ...
  }
}
```

#### GET /api/interns/stats
Get dashboard statistics
```
Response (200 OK):
{
  "totalInterns": 5,
  "totalTasks": 12,
  "completedTasks": 8,
  "pendingTasks": 4
}
```

### Tasks Endpoints (6)

#### GET /api/tasks
Get all tasks with optional filtering
```
Query Parameters:
- status (optional): pending, in_progress, or completed
- intern_id (optional): Filter by intern

Response (200 OK):
[
  {
    "id": 1,
    "intern_id": 1,
    "title": "Project Setup",
    "description": "Setup project environment",
    "status": "completed",
    "created_at": "2024-01-16T10:00:00Z",
    "updated_at": "2024-01-20T10:00:00Z"
  }
]
```

#### GET /api/tasks/:id
Get single task
```
Response (200 OK):
{
  "id": 1,
  "intern_id": 1,
  "title": "Project Setup",
  "description": "Setup project environment",
  "status": "completed",
  "created_at": "2024-01-16T10:00:00Z"
}
```

#### POST /api/tasks
Create new task
```json
Request:
{
  "intern_id": 1,
  "title": "API Development",
  "description": "Develop REST APIs for the application",
  "status": "pending"
}

Response (201 Created):
{
  "message": "Task created successfully",
  "task": { /* new task object */ }
}
```

#### PUT /api/tasks/:id
Update task details
```json
Request:
{
  "title": "API Development - Updated",
  "description": "Develop REST APIs with authentication",
  "status": "in_progress"
}

Response (200 OK):
{
  "message": "Task updated successfully",
  "task": { /* updated task object */ }
}
```

#### PATCH /api/tasks/:id/status
Update task status
```json
Request:
{
  "status": "completed"
}

Response (200 OK):
{
  "message": "Task status updated successfully",
  "task": { /* updated task object */ }
}
```

#### DELETE /api/tasks/:id
Delete task
```
Response (200 OK):
{
  "message": "Task deleted successfully",
  "task": { /* deleted task object */ }
}
```

### Status Codes Reference

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid parameters |
| 401 | Unauthorized - Missing/invalid token |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal error |

---

## 📁 Project Structure

```
SMV-WebAssignment/
│
├── backend/                         # Node.js/Express API
│   ├── src/
│   │   ├── server.js               # Main Express app
│   │   │
│   │   ├── config/
│   │   │   └── database.js         # PostgreSQL pool configuration
│   │   │
│   │   ├── middleware/
│   │   │   └── auth.js             # JWT verification middleware
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.js   # Login/register logic
│   │   │   ├── internController.js # Intern CRUD operations
│   │   │   └── taskController.js   # Task CRUD operations
│   │   │
│   │   └── routes/
│   │       ├── authRoutes.js       # /api/auth endpoints
│   │       ├── internRoutes.js     # /api/interns endpoints
│   │       └── taskRoutes.js       # /api/tasks endpoints
│   │
│   ├── database.sql                # Database schema and indexes
│   ├── create-admin.js             # Admin user creation script
│   ├── package.json                # Dependencies and scripts
│   ├── .env                        # Environment variables
│   └── .gitignore                  # Git ignore rules
│
├── frontend/                        # React Application
│   ├── src/
│   │   ├── index.js                # React entry point
│   │   ├── App.js                  # Main App component with routing
│   │   ├── App.css                 # Global styles
│   │   │
│   │   ├── components/
│   │   │   ├── Navigation.js       # Top navigation bar
│   │   │   ├── Navigation.css      # Navigation styles
│   │   │   └── ProtectedRoute.js   # Route protection wrapper
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.js            # Admin login page
│   │   │   ├── Auth.css            # Login page styles
│   │   │   ├── Dashboard.js        # Dashboard with statistics
│   │   │   ├── Dashboard.css       # Dashboard styles
│   │   │   ├── Interns.js          # Interns management page
│   │   │   ├── Interns.css         # Interns styles
│   │   │   ├── Tasks.js            # Tasks management page
│   │   │   └── Tasks.css           # Tasks styles
│   │   │
│   │   ├── services/
│   │   │   └── api.js              # Axios API client with interceptors
│   │   │
│   │   └── utils/
│   │       └── AuthContext.js      # Authentication context provider
│   │
│   ├── public/
│   │   └── index.html              # HTML entry point
│   │
│   ├── package.json                # Dependencies and scripts
│   └── .gitignore                  # Git ignore rules
│
├── .gitignore                       # Root git ignore
└── README.md                        # This file
```

---

## 📖 Usage Guide

### 1. Dashboard
- **View Statistics**: See total interns, tasks, completed, and pending counts
- **Quick Access**: Navigate to other sections from the dashboard
- **Overview**: Get a quick understanding of the system status

### 2. Interns Management
**Viewing Interns:**
1. Click "Interns" in navigation
2. See all interns in a table format
3. View ID, name, email, department, joining date, and attendance count

**Search Interns:**
1. Enter name or email in search box
2. Results update in real-time
3. Clear search to see all interns

**Filter by Department:**
1. Enter department name in filter box
2. Table shows only matching interns
3. Combine with search for precise filtering

**Add Intern:**
1. Click "Add New Intern" button
2. Fill in form: name, email, department, joining date
3. Click "Create" to save
4. Email must be unique and valid format

**Edit Intern:**
1. Click "Edit" button in the row
2. Modify details in modal
3. Click "Update" to save changes

**Delete Intern:**
1. Click "Delete" button
2. Confirm deletion
3. Intern and all associated tasks are deleted

**Mark Attendance:**
1. Click "Mark" button in the row
2. Attendance count increases by 1
3. Updates immediately in table

### 3. Tasks Management
**Viewing Tasks:**
1. Click "Tasks" in navigation
2. See all tasks with intern name, title, description, status
3. Status shown as colored badge

**Filter by Status:**
1. Select status from dropdown (All, Pending, In Progress, Completed)
2. Table updates to show matching tasks
3. Helps track task progress

**Create Task:**
1. Click "Create New Task" button
2. Select intern from dropdown
3. Enter title (required) and description (optional)
4. Set initial status
5. Click "Create" to save

**Edit Task:**
1. Click "Edit" button in the row
2. Modify title, description, or status
3. Click "Update" to save

**Update Task Status:**
1. Click "Complete" to mark as done
2. Click "Reopen" to change completed task back to pending
3. Or use Edit to set specific status

**Delete Task:**
1. Click "Delete" button
2. Confirm deletion
3. Task is removed from system

### 4. Authentication
**Login:**
1. Enter admin username and password
2. Submit form
3. JWT token stored in localStorage
4. Redirected to dashboard

**Logout:**
1. Click username/Logout in top navigation
2. Token removed from localStorage
3. Redirected to login page

---

## 🔐 Security Features

- ✅ **Password Hashing**: Passwords hashed with bcryptjs (10 rounds)
- ✅ **JWT Authentication**: Token-based authentication with expiration
- ✅ **Protected Routes**: Frontend routes require valid token
- ✅ **API Protection**: Backend endpoints validate JWT before processing
- ✅ **CORS Security**: Cross-origin requests configured and allowed
- ✅ **Environment Secrets**: Sensitive data stored in .env (not committed to git)
- ✅ **Input Validation**: Both frontend and backend validate all inputs
- ✅ **Error Handling**: Errors don't expose system details
- ✅ **SQL Injection Protection**: Using parameterized queries

---

## 🐛 Troubleshooting

### Database Connection Error
**Error**: `Error: connect ECONNREFUSED 127.0.0.1:5432`

**Solution:**
1. Ensure PostgreSQL is running:
   - Windows: `net start postgresql-x64-15`
   - Linux: `sudo service postgresql start`
   - Mac: `brew services start postgresql`

2. Verify connection details in `.env`
3. Check database exists: `psql -U postgres -l`

### Port Already in Use
**Error**: `Port 5000/3000 already in use`

**Solution:**
```bash
# Windows - Find and kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac - Find and kill process on port 5000
lsof -i :5000
kill -9 <PID>
```

### npm Package Version Error
**Error**: `npm error notarget No matching version found`

**Solution:**
```bash
npm cache clean --force
npm install
```

### Cannot Find psql Command
**Error**: `psql : The term 'psql' is not recognized`

**Solution:**
1. Add PostgreSQL to PATH environment variable
2. Or use full path: `"C:\Program Files\PostgreSQL\15\bin\psql"`
3. Or use pgAdmin GUI

### Login Failed
**Error**: `Invalid username or password`

**Solution:**
1. Verify admin user exists in database
2. Clear browser localStorage: DevTools → Application → Storage → Local Storage → Clear
3. Verify JWT_SECRET in .env is set
4. Try again

### CORS Error
**Error**: `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
1. Ensure backend is running on port 5000
2. Check frontend proxy in `frontend/package.json`
3. Verify CORS is enabled in backend

### Database Schema Not Loaded
**Solution:**
```bash
psql -U postgres -d intern_management -f backend/database.sql
```

### Frontend Cannot Connect to Backend
**Error**: `Network Error: connect ECONNREFUSED 127.0.0.1:5000`

**Solution:**
1. Ensure backend is running (`npm run dev`)
2. Check backend is on port 5000
3. Verify no firewall blocking localhost:5000

---

## 📝 Setup Checklist

Before using the application:
- [ ] Node.js installed and working
- [ ] PostgreSQL installed and running
- [ ] Project extracted/cloned
- [ ] Backend dependencies installed (`npm install` in backend)
- [ ] Frontend dependencies installed (`npm install` in frontend)
- [ ] Database created (`CREATE DATABASE intern_management`)
- [ ] Schema loaded (`psql -f backend/database.sql`)
- [ ] `.env` file created in backend with all variables
- [ ] JWT_SECRET generated and added to `.env`
- [ ] Admin user created (`node create-admin.js`)
- [ ] Backend running (`npm run dev`)
- [ ] Frontend running (`npm start`)
- [ ] Can access http://localhost:3000
- [ ] Can login with admin credentials

---

## 🔑 Default Credentials

After initial setup:
- **Username**: `admin`
- **Password**: `admin` (or your custom password from setup)

---

## 💡 Tips & Best Practices

1. **JWT Token**: Expires after 7 days, configure in JWT_EXPIRE
2. **Database**: Includes indexes for optimal query performance
3. **Validation**: All forms have both client and server validation
4. **Error Messages**: Clear feedback for user actions
5. **Responsive**: Works on desktop, tablet, and mobile
6. **Scalable**: Clean architecture for easy extension

---

## 📊 Performance Considerations

- Database queries use indexes for fast lookups
- Frontend uses Context API for efficient state management
- Axios interceptors handle token management automatically
- CSS is optimized for production builds
- Backend uses connection pooling for database efficiency

---

## 🚀 Production Deployment

Before deploying:
1. Change `NODE_ENV` to `production`
2. Generate a new, strong `JWT_SECRET`
3. Use a strong `DB_PASSWORD`
4. Set appropriate `JWT_EXPIRE` time
5. Configure CORS for specific domains
6. Use HTTPS in production
7. Implement rate limiting
8. Set up monitoring and logging
9. Use environment-specific `.env` files
10. Backup database regularly

---

## 📧 Support & Documentation

For issues:
1. Check this README troubleshooting section
2. Verify all prerequisites are installed
3. Check error messages in browser console and backend logs
4. Ensure database is running and accessible
5. Review .env configuration

---

## 📄 License

This project is open source and available under the MIT License.

---

## 📍 Project Information

- **Name**: Intern Management Portal
- **Version**: 1.0.0
- **Created**: 2026
- **Status**: Production Ready
- **Tech Stack**: MERN (MongoDB replaced with PostgreSQL)

---

## ✅ What's Included

✅ Complete backend REST API with 17 endpoints
✅ Full-featured React frontend with 4 pages
✅ PostgreSQL database with schema
✅ JWT authentication system
✅ Admin user management
✅ Intern CRUD operations
✅ Task CRUD operations
✅ Attendance tracking
✅ Search and filtering
✅ Form validation
✅ Error handling
✅ Responsive design
✅ Complete documentation
✅ Helper scripts for setup

---

**Ready to use! Start with Quick Start section above. Good luck! 🚀**
