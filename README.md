# Konvergence — Anonymous Feedback Platform

Konvergence is a full-stack web application for receiving anonymous feedback. A user creates an account, gets a unique shareable link, and can view or delete messages submitted through that link.

The interface uses a dark glassmorphism design with navy and amber accents.

## Features

- **Account authentication:** email/password signup and login, bcrypt password hashing, and JWT sessions.
- **Unique feedback links:** each account receives a generated link ID that can be shared publicly.
- **Anonymous submissions:** public senders submit a message without creating an account; feedback records store the message and the recipient's user ID, not a sender profile.
- **Private inbox:** authenticated users can retrieve and delete feedback associated with their own account.
- **Abuse controls:** separate rate limits for authentication and public feedback submissions.
- **Input handling:** message length and empty submissions are validated; user-provided text is escaped before storage.
- **Responsive interface:** React pages for the landing page, signup, login, inbox dashboard and public feedback form.

> **Privacy note:** “Anonymous” here means the application does not ask public senders to identify themselves and does not attach a sender account to a feedback record. The API uses request IP addresses for rate limiting, and hosting providers or reverse proxies may maintain their own request logs. Feedback content is stored in MongoDB; this repository does not implement application-level encryption for messages. Do not use the app to collect highly sensitive information.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite 8, React Router, Axios, Tailwind CSS 4 |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | bcrypt, JSON Web Tokens |
| Security middleware | Helmet, express-rate-limit |

## Project structure

```text
konvergence-app/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── contexts/
    │   ├── layouts/
    │   ├── pages/
    │   └── services/
    └── package.json
```

## Run locally

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- A MongoDB connection string (for example, a MongoDB Atlas cluster)

### 1. Configure the backend

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Install dependencies and start the API:

```bash
cd backend
npm install
npm run dev
```

The API runs at `http://localhost:5000`.

### 2. Configure the frontend

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Install dependencies and start Vite:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## API overview

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/signup` | Create an account |
| POST | `/api/auth/login` | Authenticate and receive a JWT |
| GET | `/api/auth/me` | Get the authenticated user's profile |
| POST | `/api/feedback/:linkId` | Submit anonymous feedback |
| GET | `/api/feedback` | Retrieve the authenticated user's feedback |
| DELETE | `/api/feedback/:id` | Delete feedback owned by the authenticated user |

Protected endpoints require an `Authorization: Bearer <token>` header.

## Security implementation

- Passwords are hashed with bcrypt; they are not stored as plaintext.
- JWTs are signed using the `JWT_SECRET` environment variable and expire after seven days.
- Helmet sets HTTP security headers.
- Express JSON request bodies are limited to 10 KB.
- Rate limits are applied to authentication and public feedback submission routes.
- Feedback deletion checks that the authenticated user owns the record.

These controls reduce common risks but are not a guarantee that the application is fully secure or untraceable. Before a public production deployment, configure HTTPS, a strong secret, production-specific CORS origins, persistent rate-limit storage, database access controls, backups and monitoring. Consider moving authentication tokens out of localStorage into secure, HttpOnly cookies.

## Current limitations

- No email verification or password reset flow.
- No moderation or reporting workflow for abusive messages.
- No application-level encryption for feedback content.
- The frontend API URL must be configured for the deployment environment.
- Automated test coverage and a deployment pipeline are not currently included in this repository.

## License

No license file is currently included. Add a license before presenting the code as open source or granting reuse rights.
