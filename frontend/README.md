# Task Manager — Frontend

React SPA that consumes the Task Manager API.

## Setup

```bash
cp .env.example .env   # point VITE_API_URL at your backend
npm install
npm run dev
```

Runs on `http://localhost:5173`. The backend must be running for login/data
to work — see `../backend/README.md`.

## Structure

- `pages/` — Login, Register, Dashboard (one component per route)
- `components/` — TaskItem (single task row), ProtectedRoute (auth guard)
- `context/AuthContext.jsx` — global auth state, exposes `useAuth()`
- `api/client.js` — configured axios instance, auto-attaches the JWT
