# MERN Starter

A production-ready MERN stack starter with JWT authentication.

## Stack
- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB + Mongoose
- **Auth**: JWT

## Project Structure
```
MERN-starter/
├── client/          # React (Vite) frontend
├── server/          # Node.js + Express backend
├── .env.example     # Environment variable template
└── README.md
```

## Quick Start

### 1. Clone & Install

```bash
# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### 2. Environment Variables

```bash
# Server
cp .env.example server/.env
# Fill in MONGO_URI and JWT_SECRET

# Client
cp .env.example client/.env
# VITE_API_URL is already set for local dev
```

### 3. Run

```bash
# Terminal 1 — Backend (from /server)
npm run dev

# Terminal 2 — Frontend (from /client)
npm run dev
```

- Frontend: http://localhost:5173
- Backend:  http://localhost:5000

## API Endpoints

| Method | Endpoint                | Description   |
|--------|-------------------------|---------------|
| POST   | /api/v1/auth/signup     | Register user |
| POST   | /api/v1/auth/login      | Login user    |

## Auth Flow
1. User signs up → password hashed with bcrypt → stored in MongoDB
2. User logs in → JWT token returned → stored in localStorage
3. Protected routes → token sent via `Authorization: Bearer <token>` header
