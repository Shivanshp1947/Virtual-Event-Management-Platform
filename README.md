# Virtual Event Management Platform API

A comprehensive backend system built with Node.js and Express to manage virtual events. This project demonstrates secure authentication, Role-Based Access Control (RBAC), and automated asynchronous notifications.

## 🚀 Key Features

- **Secure Authentication**: Implementation of signup and login using `bcryptjs` for password hashing and `jsonwebtoken` (JWT) for session management.
- **Role-Based Access Control (RBAC)**: Distinct permissions ensure sensitive operations (Create/Update/Delete) are restricted to **Organizers**, while **Attendees** can view and register for events.
- **Event Lifecycle Management (CRUD)**: Full suite of endpoints to manage events stored in an in-memory data structure.
- **Asynchronous Notifications**: Automated HTML email confirmations sent via `Nodemailer` upon successful event registration.
- **Comprehensive Testing**: Automated test suite using `Jest` and `Supertest` covering authentication, authorization, and core business logic.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Security**: Bcryptjs, JSON Web Token (JWT)
- **Email**: Nodemailer
- **Testing**: Jest, Supertest

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd <repository-folder>

## 2. Install Dependencies
    ```bash
    npm install


3. Configure Environment Variables
Create a .env file in the root directory and add:
    ```bash
    PORT=4000
    JWT_SECRET=your_secure_random_string
    EMAIL_USER=your_gmail@gmail.com
    EMAIL_PASS=your_16_digit_google_app_password

4. **Run the Application:**
    ```bash
    npm start

5. **Run Tests**
    ```bash
    npm test


🔌 API Endpoints

1. User Authentication
Method	Endpoint	Description
POST	/users/signup	Register a new user
POST	/users/login	Authenticate user and receive a JWT

2. Event Browsing (All Authenticated Users)
Method	Endpoint	Description
GET	/events	Fetch all available events (Requires login)

3. Event Management (Organizers Only)
Method	Endpoint	Description
POST	/events	Create a new event
PUT	/events/:id	Update event details
DELETE	/events/:id	Remove an event

4. Event Registration (Attendees)
Method	Endpoint	Description
POST	/event/:id/register	Register for an event and receive email confirmation