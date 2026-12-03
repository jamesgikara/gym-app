# Iron Yard Gym

A small gym website: members sign up, log in, book classes and see the class roster.

- `backend/`: Express 5 + MongoDB API (JWT login)
- `frontend/`: React 19 + Vite

Requires Node 22.22+ (react-router 8) and a running MongoDB.

## Run it

```bash
# 1. backend (http://localhost:3000)
cd backend
cp .env.example .env      # optional; set JWT_SECRET for anything beyond local dev
npm install
npm start

# 2. frontend (http://localhost:5173), in a second terminal
cd frontend
npm install
npm run dev
```

## API

| Method | Path            | Auth | Purpose                              |
|--------|-----------------|------|--------------------------------------|
| POST   | `/signup`       | no   | create account                       |
| POST   | `/login`        | no   | returns `{ token, name, username }`  |
| GET    | `/bookings`     | yes  | class roster (member ID shown only on your own rows) |
| POST   | `/bookings`     | yes  | book a class                         |
| PUT    | `/bookings/:id` | yes  | edit your own booking                |
| DELETE | `/bookings/:id` | yes  | cancel your own booking              |

## Features

- Sign up / log in with JWT authentication; protected dashboard and API
- Dashboard with summary tiles, in-page navigation, and a class-popularity bar chart
- Book, edit and cancel class bookings (stored in MongoDB)
- Roster search by member name, filter by class, and "my bookings only"
- Client-side and server-side validation, success and error messages

Send the token as `Authorization: Bearer <token>`.

## Making it yours

- Gym name: `GYM_NAME` in `frontend/src/constants.js` (and `<title>` in `frontend/index.html`).
- Classes and plans: `frontend/src/constants.js` **and** `backend/constants.js` (keep them in sync).
- Colours: CSS variables at the top of `frontend/src/index.css`.
- Class photos: `frontend/src/assets/classes/` (one per class; replace a file and keep its name).
