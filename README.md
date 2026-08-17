# Task Manager — Full-Stack To-Do App

A full-stack task management application with user authentication, built to
practice REST API design, relational databases, and secure auth flows.

## Live Demo

- Frontend: [Add your Vercel link here]
- Backend API: [Add your Railway/Render link here]

## Screenshot

[Add a screenshot here]

## Built With

**Frontend**
- React + Vite
- React Router (client-side routing)
- Tailwind CSS v4
- Axios

**Backend**
- Node.js + Express
- PostgreSQL (`pg` driver, raw parameterized SQL)
- JWT authentication
- bcryptjs for password hashing

## Features

- Email/password registration and login
- Passwords hashed with bcrypt, never stored in plain text
- JWT-based authentication with protected routes (frontend + backend)
- Full CRUD on tasks: create, list, edit inline, toggle complete, delete
- Per-user data isolation — every query is scoped to the logged-in user,
  verified with automated tests (see `backend/README.md`)
- Parameterized SQL queries (no string concatenation) to prevent SQL injection

## Project Structure

```
todo-app/
├── backend/          Express API + PostgreSQL
│   ├── src/
│   │   ├── controllers/   business logic
│   │   ├── routes/        endpoint definitions
│   │   ├── middleware/    JWT auth guard
│   │   └── db/             connection + schema.sql
│   └── README.md
└── frontend/         React SPA
    ├── src/
    │   ├── pages/          Login, Register, Dashboard
    │   ├── components/     TaskItem, ProtectedRoute
    │   ├── context/        AuthContext (global auth state)
    │   └── api/             axios client
    └── README.md
```

## Getting Started

See `backend/README.md` and `frontend/README.md` for setup instructions for
each half of the app. You need both running at the same time:

1. Start PostgreSQL and set up the backend `.env`
2. Run the backend: `cd backend && npm install && npm run dev`
3. Run the frontend: `cd frontend && npm install && npm run dev`
4. Open `http://localhost:5173`

## What I Learned

- Designing a REST API with proper resource-based routes
- Implementing JWT authentication from scratch (not a library like Auth0)
- Writing parameterized SQL queries and understanding SQL injection risk
- Scoping every database query to the authenticated user to prevent
  horizontal privilege escalation (one user accessing another's data)
- Managing global auth state in React with Context API
- Protecting routes on both the frontend (redirect) and backend (401s)

## Author

Leonardo — [your portfolio / LinkedIn / GitHub link]
