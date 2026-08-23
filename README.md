# Employee Management System

A full-stack web application for managing employees and departments, built with Spring Boot, React, and MySQL.

## Tech Stack
- **Backend:** Java, Spring Boot, Spring Security, Spring Data JPA, JWT Authentication
- **Frontend:** React.js, React Router, Axios, Recharts
- **Database:** MySQL

## Features
- JWT-based authentication (Signup/Login)
- Role-based access control (Admin/Employee)
- Employee CRUD operations with search
- Department management
- Admin dashboard with department-wise employee statistics (bar chart)
- Recently joined employees list

## Project Structure
employee-management-system/
├── backend/ (Spring Boot REST API)
└── frontend/ (React application)


## Setup Instructions

### Backend
1. Navigate to `backend/` folder
2. Create a MySQL database named `ems_db`
3. Update `src/main/resources/application.properties` with your MySQL username/password
4. Run: `./mvnw spring-boot:run`
5. Backend runs on `http://localhost:8080`

### Frontend
1. Navigate to `frontend/` folder
2. Run: `npm install`
3. Run: `npm run dev`
4. Frontend runs on `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|--------------|
| POST | /api/auth/signup | Register new user |
| POST | /api/auth/login | Login and get JWT token |
| GET | /api/employees | Get all employees (search, pagination) |
| POST | /api/employees | Create employee (Admin only) |
| PUT | /api/employees/{id} | Update employee (Admin only) |
| DELETE | /api/employees/{id} | Delete employee (Admin only) |
| GET | /api/departments | Get all departments |
| POST | /api/departments | Create department (Admin only) |
| GET | /api/dashboard/stats | Get dashboard statistics |

## Author
Shruti Mishra