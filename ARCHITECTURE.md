# Twiggy Genie - System Architecture

## 1. Project Overview
Twiggy Genie is a smart food discovery and restaurant
recommendation application.

## 2. Technologies Used
- Frontend: HTML, CSS, JavaScript
- Backend: Python, FastAPI
- Database: JSON files
- Version Control: Git and GitHub

## 3. System Architecture

User
  ↓
Frontend (HTML, CSS, JavaScript)
  ↓
Backend API (FastAPI)
  ↓
JSON Data Storage
  ↓
Response displayed to User

## 4. Main Modules
- Restaurant Listing
- Food Menu
- Cart Management
- Food Recommendation
- Chat Assistant

## 5. Data Flow
The user interacts with the frontend.
The frontend sends requests to the FastAPI backend.
The backend retrieves data from JSON files.
The results are displayed on the frontend.

## 6. Future Enhancements
- User Authentication
- Payment Integration
- Live Order Tracking
- Cloud Database
## Data Model

The application uses JSON files to store restaurant and dish data.
Restaurant details include name, city, cuisine, rating and opening hours.
Dishes are linked to their respective restaurants.

## Trade-offs

- JSON storage is simple to maintain but is less scalable than a database.
- FastAPI provides a lightweight backend for handling requests.
- The current catalogue uses static data instead of live restaurant data.