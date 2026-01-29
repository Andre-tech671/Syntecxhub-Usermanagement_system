# User Management REST API App

## Overview

This project is a full-stack user management application designed to demonstrate building a RESTful API with CRUD operations. It consists of a React frontend for user interaction and a Node.js/Express backend for handling API requests. The app allows users to create, read, update, and delete user records (name, email, age). The backend uses MongoDB with Mongoose for data persistence, making it suitable for development and production. CORS is enabled for local development to allow the frontend to communicate with the backend.

Key features:
- Create, read, update, and delete users.
- Input validation using Joi.
- Responsive React UI with forms and tables.
- Logging with Morgan for request monitoring.

## Project Structure

```
Syntecxhub-Usermanagement_system/
├── .gitignore
├── project.txt
├── README.md
├── backend/
│   ├── package-lock.json
│   ├── package.json
│   ├── server.js
│   ├── models/
│   │   └── User.js
│   └── routes/
│       └── users.js
└── frontend/
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package-lock.json
    ├── package.json
    ├── README.md
    ├── vite.config.js
    ├── public/
    │   └── vite.svg
    └── src/
        ├── api.js
        ├── App.css
        ├── App.jsx
        ├── index.css
        ├── main.jsx
        ├── assets/
        │   └── react.svg
        └── components/
            ├── UserForm.jsx
            └── UserList.jsx
```

## System Design

### Architecture

The application follows a client-server architecture:

- **Frontend**: A single-page application (SPA) built with React and Vite. It handles user interactions, form submissions, and displays data in a table format. Axios is used for making HTTP requests to the backend API.

- **Backend**: A RESTful API server built with Node.js and Express. It processes requests, validates data, manages the in-memory user store, and returns JSON responses. Middleware includes CORS for cross-origin requests, JSON parsing, and request logging.

- **Data Storage**: MongoDB with Mongoose for data persistence. User data is stored in a MongoDB database, ensuring persistence across server restarts and scalability for production use.

### Components

#### Backend Components
- **Express App**: Core server handling routing and middleware.
- **Middleware**:
  - CORS: Allows requests from the frontend (localhost:5173).
  - Express JSON: Parses incoming JSON payloads.
  - Morgan: Logs HTTP requests for debugging.
- **Validation**: Joi schemas ensure data integrity (e.g., email format, age range).
- **Routes**: RESTful endpoints for user operations.
- **In-Memory Store**: Simple array for user data with auto-incrementing IDs.

#### Frontend Components
- **App.jsx**: Main component orchestrating the layout and state management.
- **UserForm.jsx**: Handles creating and editing users with form validation and error handling.
- **UserList.jsx**: Displays users in a table with edit and delete actions.
- **api.js**: Centralized Axios functions for API interactions.
- **Styles**: Custom CSS for layout, including grid, cards, and buttons.

### Data Flow

1. **User Action**: User interacts with the frontend (e.g., fills a form to create a user).
2. **Frontend Request**: React component calls an API function from `api.js`, sending an HTTP request to the backend.
3. **Backend Processing**:
   - Middleware processes the request (logging, parsing).
   - Route handler validates input using Joi.
   - Operation performed on the in-memory store (add, update, delete, or retrieve).
4. **Response**: Backend sends a JSON response (success or error).
5. **Frontend Update**: React updates the UI based on the response, refreshing the user list or showing errors.

This flow ensures separation of concerns, with the frontend focusing on presentation and the backend on logic and data management.

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher) and npm installed on your system.
- A code editor like VS Code.

### Backend Setup
1. Navigate to the backend directory:
   ```
   cd backend
   ```
2. Install dependencies:
   ```
   npm install
   ```
   This installs Express, CORS, Dotenv, Joi, Morgan, and Mongoose.
3. Set up MongoDB:
   - Create a MongoDB Atlas account and cluster, or set up a local MongoDB instance.
   - Create a `.env` file in the backend directory with your MongoDB connection string:
     ```
     MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
     PORT=5000
     ```
     Replace with your actual MongoDB URI.

### Frontend Setup
1. Navigate to the frontend directory:
   ```
   cd ../frontend
   ```
2. Install dependencies:
   ```
   npm install
   ```
   This installs React, Vite, Axios, and other dev dependencies.

## Running the App

1. Start the backend server:
   ```
   cd backend
   npm run dev
   ```
   The server will run on http://localhost:5000. You'll see console logs for incoming requests.

2. Start the frontend development server:
   ```
   cd ../frontend
   npm run dev
   ```
   The app will be available at http://localhost:5173.

3. Open http://localhost:5173 in your browser to interact with the app.

Note: Run both servers simultaneously. For convenience, you can use tools like `concurrently` to start both with a single command (add it to the root package.json if desired).

## API Documentation

The backend exposes a RESTful API at `http://localhost:5000/api`.

### Endpoints

- **GET /**: Returns a welcome message.
  - Response: `{"message": "User Management API"}`

- **POST /api/users**: Create a new user.
  - Body: `{"name": "string", "email": "string", "age": "number"}`
  - Response: Created user object with ID.
  - Status: 201 on success, 400 on validation error.

- **GET /api/users**: Retrieve all users.
  - Response: Array of user objects.

- **GET /api/users/:id**: Retrieve a user by ID.
  - Response: User object or 404 if not found.

- **PUT /api/users/:id**: Update a user fully (all fields required).
  - Body: Same as POST.
  - Response: Updated user object or 404/400 errors.

- **PATCH /api/users/:id**: Update a user partially (optional fields).
  - Body: Partial user object.
  - Response: Updated user object or 404/400 errors.

- **DELETE /api/users/:id**: Delete a user by ID.
  - Response: `{"message": "User deleted"}` or 404 if not found.

### Validation Rules
- Name: String, 2-100 characters, required.
- Email: Valid email format, required.
- Age: Integer, 0-120, required.

### Example API Calls (using curl or Postman)

- Create user:
  ```
  curl -X POST http://localhost:5000/api/users -H "Content-Type: application/json" -d '{"name": "Andre", "email": "andre@example.com", "age": 28}'
  ```

- Get all users:
  ```
  curl http://localhost:5000/api/users
  ```

- Update user:
  ```
  curl -X PUT http://localhost:5000/api/users/1 -H "Content-Type: application/json" -d '{"name": "Andre Updated", "email": "andre@example.com", "age": 29}'
  ```

- Delete user:
  ```
  curl -X DELETE http://localhost:5000/api/users/1
  ```

## Next Steps and Enhancements

This app serves as a foundation for more advanced features. Potential improvements include:

- **Persistence**: Replace the in-memory store with a database like PostgreSQL (using Prisma) or MongoDB (using Mongoose) for data persistence.
- **Authentication**: Add JWT-based authentication and role-based access control (e.g., admin vs. user roles).
- **UI Enhancements**: Integrate Tailwind CSS or a component library like Ant Design for a more polished interface.
- **Error Handling**: Implement global error handling and better user feedback.
- **Testing**: Add unit and integration tests using Jest and Supertest.
- **Deployment**: Containerize with Docker and deploy to platforms like Heroku or Vercel.
- **Security**: Add rate limiting, input sanitization, and HTTPS.


