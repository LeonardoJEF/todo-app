# Task Manager — Backend

Express + PostgreSQL REST API with JWT authentication.

## Setup

1. Install [PostgreSQL](https://www.postgresql.org/download/) locally, or use
   a free hosted instance (e.g. [Neon](https://neon.tech), [Railway](https://railway.app)).

2. Create a database:
   ```sql
   CREATE DATABASE todo_app;
   ```

3. Apply the schema:
   ```bash
   psql -d todo_app -f src/db/schema.sql
   ```

4. Copy `.env.example` to `.env` and fill in your real values:
   ```bash
   cp .env.example .env
   ```

5. Install dependencies and run:
   ```bash
   npm install
   npm run dev
   ```

The API runs on `http://localhost:4000` by default.

## API Endpoints

| Method | Endpoint             | Auth required | Description              |
|--------|-----------------------|:---:|---------------------------|
| POST   | `/api/auth/register`  | No  | Create a new account      |
| POST   | `/api/auth/login`     | No  | Log in, get a JWT         |
| GET    | `/api/tasks`          | Yes | List your tasks           |
| POST   | `/api/tasks`          | Yes | Create a task              |
| PATCH  | `/api/tasks/:id`      | Yes | Update title/completed    |
| DELETE | `/api/tasks/:id`      | Yes | Delete a task              |

Protected routes require an `Authorization: Bearer <token>` header.

## Security Notes

- Passwords are hashed with bcrypt (10 salt rounds), never stored in plain text
- All SQL queries are parameterized (`$1, $2...`) to prevent SQL injection
- Every task query filters by `user_id`, so one user can never read, edit,
  or delete another user's tasks — even by guessing a task id
