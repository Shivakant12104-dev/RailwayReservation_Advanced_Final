# Advanced Railway Reservation System
## 📦 Table of Contents
## 📁 Project Structure
## 🛠️ Prerequisites
## 🔧 Installation & Setup
## ▶️ Running the Application
## 🗄️ Database Configuration
## 🔐 Security Features
## 📡 API Endpoints
## 🌐 Frontend Pages
## 🚀 Deployment
## 👥 User Credentials
## 📦 Dependencies
## 🐛 Known Issues & Troubleshooting
## 📄 License

This project is part of a Final-Year Major Project submission. 

All rights reserved. Do not distribute without permission.

---

Built with ❤️ using FastAPI, React, MySQL, and JWT Authentication

---

### Common Issues

1. **Backend won't start**
   - Ensure MySQL is running
   - Check `.env` file exists with correct credentials
   - Verify `requirements.txt` is installed

2. **Frontend won't compile**
   - Run `npm install` to install dependencies
   - Ensure Node.js version is 18+
   - Check `vite.config.js` configuration

3. **Login fails**
   - Ensure admin user was created with `python create_admin.py`
   - Verify JWT_SECRET matches between `.env` and backend code
   - Check browser localStorage for token storage

4. **Booking shows RAC instead of CONFIRMED**
   - This is normal when train capacity is near full
   - CONFIRMED when `available_seats > 0`, else RAC

5. **CORS errors**
   - Ensure both servers running on correct ports (5173 and 8000)
   - Verify `.env` JWT_SECRET is configured correctly

### Need Help?

- Check the API documentation at `http://localhost:8000/docs`
- Review the backend `app.py` for endpoint details
- Ensure database tables have correct schema
- Contact: Review project documentation or source code

---

### Backend (Python)

- `fastapi` - API framework
- `uvicorn` - ASGI server
- `sqlalchemy` - ORM and database abstraction
- `pyjwt` - JWT token generation
- `passlib[bcrypt]` - Password hashing
- `pydantic-settings` - Configuration management
- `cors-middleware` - CORS handling

### Frontend (JavaScript/TypeScript)

- `react` - UI library
- `react-dom` - DOM rendering
- `react-router-dom` - Client-side routing
- `vite` - Development server and build tool
- `axios` - HTTP client (if used)
```

### Admin Account (created by `create_admin.py`)

```
Email:      admin@railway.com
Password:   Admin@Railway2024
Role:       ADMIN
JWT Token:  Generated upon login
```

### Sample User Account

```
Email:      newuser@test.com (or any registered email)
Password:   password123 (or user-chosen password)
Role:       USER
```

### Test Credentials for Demonstration

- **Admin Login:** `admin@railway.com` / `Admin@Railway2024`
- **User Login:** Register a new account or use any registered email/password
```

### Development Mode

```bash
# Backend
cd backend
python -m uvicorn app:app --host 0.0.0.0 --port 8000

# Frontend (in separate terminal)
cd frontend
npm run dev -- --host 0.0.0.0
# Or simply:
vite --host 0.0.0.0 -p 5173
```

### Production Build

```bash
# Frontend production build
cd frontend
npm run build

# Serve frontend static files
# Configure backend to serve frontend or use reverse proxy
```

### Docker Deployment (Optional)

```bash
# Use docker-compose.yml if available
docker compose up --build
```

The application features **9 professional React pages**:

| Page | Route | Description |
|------|-------|-------------|
| **Home** | `/` | Landing page, auto-redirects authenticated users to `/trains` |
| **Login** | `/login` | JWT-based login with form validation |
| **Register** | `/register` | User registration with name/email/password |
| **Train Search** | `/trains` | Lists trains from backend API with loading/error states |
| **Seat Availability** | `/bookings` | Smart seat booking with CONFIRMED/RAC status |
| **My Bookings** | `/my-bookings` | User's booking history from backend |
| **PNR Lookup** | `/pnr-lookup` | PNR status lookup form |
| **Admin Dashboard** | `/admin` | Role-restricted analytics and trains overview |

### Navigation

- Uses `react-router-dom` for client-side routing
- Navbar visible on all pages with user status display
- Authenticated users redirected from `/login` and `/register` to `/trains`

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| `POST` | `/auth/login` | User login with email/password | No |
| `POST` | `/auth/register` | Register new user account | No |

### Train Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| `GET` | `/trains` | List all available trains | No |

### Booking Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| `POST` | `/bookings` | Create booking with smart CONFIRMED/RAC allocation | Yes (JWT) |

### Admin Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------------|
| `GET` | `/admin/analytics` | Booking status analytics | Yes (role=ADMIN) |

### Sample API Calls

#### Login
```bash
curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@railway.com", "password": "Admin@Railway2024"}'
```

#### Register
```bash
curl -X POST http://localhost:8000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "user@test.com", "password": "password123", "name": "Test User"}'
```

#### List Trains
```bash
curl -X GET http://localhost:8000/trains
```

#### Create Booking
```bash
curl -X POST http://localhost:8000/bookings \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"user_id": 1, "train_id": 1, "journey_date": "2024-01-15", "passengers": 2}'
```

#### Admin Analytics
```bash
curl -X GET http://localhost:8000/admin/analytics \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### JWT Authentication

- **Token-based authentication** using JSON Web Tokens
- **Secret key:** `railway-reservation-jwt-secret-key-2024-enterprise-production-ready` (configured in `.env`)
- **Token expiration:** 60 minutes (configurable via `ACCESS_TOKEN_EXPIRE_MINUTES`)
- **Password hashing:** bcrypt with `passlib` Context
- **Token storage:** `localStorage` in frontend, auto-attached to all API requests
- **Role-based access:** `role='ADMIN'` check for dashboard endpoint

### CORS Configuration

- Allowed origins: `http://localhost:5173` and `http://127.0.0.1:5173`
- Credentials enabled for JWT token transmission
- All methods and headers allowed during development

### SQL Injection Protection

- All SQL queries use **parameterized queries** via SQLAlchemy `text()`
- No string concatenation in SQL queries
- Database cursor uses `.mappings()` for safe result handling

### Password Security

- Bcrypt hashing with automatic salt generation
- Minimum recommended password complexity
- Passwords never stored in plaintext

### Environment Variable Security

- `.env` file is **excluded from Git** via `.gitignore`
- Never commit real secrets to version control
- `.env.example` provides template without real values

### MySQL Schema

The system uses a MySQL database `railway_reservation` with the following key tables:

#### `trains` Table
```sql
CREATE TABLE trains (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    source VARCHAR(50) NOT NULL,
    destination VARCHAR(50) NOT NULL,
    total_seats INT NOT NULL,
    departure_time TIME NOT NULL,
    arrival_time TIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### `users` Table
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('USER', 'ADMIN') DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### `bookings` Table
```sql
CREATE TABLE bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    train_id INT NOT NULL,
    journey_date DATE NOT NULL,
    passengers INT DEFAULT 1,
    status ENUM('CONFIRMED', 'RAC', 'CANCELLED') DEFAULT NULL,
    pnr VARCHAR(20) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (train_id) REFERENCES trains(id)
)
```

### Seed Data - 10 Indian Train Records

The system comes pre-seeded with 10 realistic Indian train records:

| Train Name | Source | Destination | Seats | Departure | Arrival |
|------------|--------|-------------|-------|-----------|---------|
| Rajdhani Express | Delhi | Mumbai | 120 | 06:00 | 14:00 |
| Shatabdi Express | Delhi | Chennai | 150 | 07:30 | 20:30 |
| Duronto Express | Mumbai | Kolkata | 100 | 14:30 | 22:30 |
| Garib Rath | Chennai | Bangalore | 80 | 10:00 | 15:00 |
| Express Special | Delhi | Kolkata | 130 | 22:00 | 08:00 |
| Tejas Express | Mumbai | Ahmedabad | 110 | 09:00 | 14:00 |
| Jan Shatabdi | Bangalore | Hyderabad | 90 | 16:00 | 20:00 |
| Vande Bharat Express | Delhi | Jaipur | 140 | 08:00 | 13:00 |
| Swaraj Express | Kolkata | Pune | 75 | 18:00 | 02:00 |
| Himalayan Queen | Delhi | Amritsar | 60 | 11:00 | 17:00 |

### Running the Seed Script

```bash
cd backend
python seed_trains.py
```

*Output: `Successfully inserted 10 train records`*

### Start the Backend Server

```bash
cd RailwayReservation_Advanced_Final/backend
python -m uvicorn app:app --host 0.0.0.0 --port 8000
```

### Start the Frontend Server

```bash
cd RailwayReservation_Advanced_Final/frontend
npm run dev -- --host 0.0.0.0
# Or simply:
vite --host 0.0.0.0 -p 5173
```

### Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **Health Check:** http://localhost:8000/health
- **API Documentation:** http://localhost:8000/docs
- **OpenAPI JSON:** http://localhost:8000/openapi.json
```

### 1. Backend Setup

```bash
# Navigate to backend directory
cd RailwayReservation_Advanced_Final/backend

# Install Python dependencies
pip install -r requirements.txt

# Create .env file (already configured)
# The .env file should contain:
# DATABASE_URL=mysql+pymysql://railway:railway@localhost:3306/railway_reservation
# JWT_SECRET=railway-reservation-jwt-secret-key-2024-enterprise-production-ready
# ACCESS_TOKEN_EXPIRE_MINUTES=60

# Run database migrations/seed
python backend/seed_trains.py

# Create admin user
python backend/create_admin.py
```

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd RailwayReservation_Advanced_Final/frontend

# Install npm dependencies
npm install

# Verify vite.config.js is configured
# - Host: 0.0.0.0
# - Port: 5173
# - React plugin enabled
```

### Backend
- Python 3.11+
- MySQL 8.0+ database running locally
- pip (Python package manager)

### Frontend
- Node.js 18+ 
- npm 9+ or npm 10+

### System Services
- MySQL server running on `localhost:3306`
- Both backend (port 8000) and frontend (port 5173) servers

---

```
RailwayReservation_Advanced_Final/
├── backend/                    # FastAPI Python Backend
│   ├── app.py                  # Main FastAPI application
│   ├── seed_trains.py          # Database seed script
│   ├── create_admin.py         # Admin user creation script
│   ├── requirements.txt        # Python dependencies
│   ├── .env                    # Environment variables
│   └── ...
├── frontend/                   # React Vite Frontend
│   ├── src/
│   │   ├── pages/              # 9 React pages
│   │   ├── components/         # 11 UI components
│   │   ├── contexts/AuthContext.js  # JWT auth state
│   │   ├── services/api.js      # API client with JWT
│   │   ├── App.js               # Routing configuration
│   │   ├── index.js             # Entry point
│   │   └── index.css            # Professional styling
│   ├── vite.config.js          # Vite configuration
│   ├── package.json            # Dependencies
│   └── index.html              # HTML template
├── .gitignore                 # Git exclusions
└── README.md                  # This document
```

---

1. [Project Structure](#project-structure)
2. [Prerequisites](#prerequisites)
3. [Installation & Setup](#installation--setup)
4. [Running the Application](#running-the-application)
5. [Database Configuration](#database-configuration)
6. [API Endpoints](#api-endpoints)
7. [Frontend Pages](#frontend-pages)
8. [Security Features](#security-features)
9. [Deployment](#deployment)

---

## Final-Year Major Project - Full-Stack Web Application

A comprehensive railway reservation system built with **FastAPI + Python** backend and **React + Vite** frontend, featuring JWT authentication, smart seat allocation (CONFIRMED/RAC), transaction-based booking with row locking, and admin analytics.

---
