# Student Manager

A full-stack web application for managing student information with authentication, CRUD operations, and responsive design.

## Features

- User authentication (register/login)
- CRUD operations for students
- Responsive design
- API with validation
- JWT authentication
- MySQL database

## Tech Stack

### Backend
- Node.js
- Express.js
- MySQL
- JWT for authentication
- bcrypt for password hashing
- express-validator for input validation

### Frontend
- HTML5
- CSS3
- JavaScript (ES6+)
- Bootstrap 5 for responsive design

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL
- Git

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd student-manager/backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up the database:
   - Create a MySQL database named `student_manager`
   - Run the SQL script in `database.sql` to create tables and insert sample data

4. Configure environment variables:
   - Copy `.env` file and update database credentials if needed

5. Start the backend server:
   ```bash
   npm start
   ```
   The server will run on http://localhost:5001

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd student-manager/frontend
   ```

2. Open `index.html` in a web browser or serve it with a local server

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Students (Protected routes)
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

## Testing

### API Testing with Postman
1. Import the following endpoints into Postman
2. For protected routes, include Authorization header: `Bearer <token>`

### Manual Frontend Testing
1. Register a new user
2. Login with credentials
3. Add, edit, and delete students
4. Test responsive design on different screen sizes

## Deployment

### Backend Deployment (Render)
1. Create a Render account
2. Connect your GitHub repository
3. Set up environment variables in Render
4. Deploy the backend

### Frontend Deployment (GitHub Pages)
1. Push the frontend code to GitHub
2. Enable GitHub Pages in repository settings
3. Update API_BASE_URL in app.js to point to deployed backend

## Project Structure

```
student-manager/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── database.sql
└── frontend/
    ├── index.html
    ├── styles.css
    └── app.js
```

## License

This project is licensed under the MIT License.