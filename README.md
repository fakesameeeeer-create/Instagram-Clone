# Pixelgram — Instagram-style Clone (MERN)

A full-stack Instagram clone built for a final year project using MongoDB, Express, React, and Node.js.

> Named "Pixelgram" rather than "Instagram" to keep it clearly a clone/original project rather than using Meta's trademarked name and logo — worth keeping in mind for any report or demo you submit.

## Features

- JWT authentication (register / login / persistent session)
- Create posts with image upload (Multer, stored on disk and served statically)
- Home feed showing posts from people you follow
- Explore page — grid of all posts for discovery
- Like / unlike posts
- Comment on posts, delete your own comments
- Follow / unfollow users
- Profiles with avatar, bio, post grid, follower/following counts
- Edit profile (name, bio, avatar)
- User search

## Tech Stack

- **Frontend:** React 18 (Vite), React Router, Tailwind CSS, Axios, lucide-react icons
- **Backend:** Node.js, Express, MongoDB + Mongoose, JWT, bcryptjs, Multer

## Project Structure

```
instagram-clone/
├── backend/
│   ├── config/db.js
│   ├── controllers/       # auth, user, post logic
│   ├── middleware/        # JWT auth guard, multer upload
│   ├── models/            # User, Post, Comment (Mongoose schemas)
│   ├── routes/            # /api/auth, /api/users, /api/posts
│   ├── uploads/            # uploaded images (served at /uploads)
│   ├── server.js
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/axios.js        # axios instance + auth token interceptor
    │   ├── context/AuthContext.jsx
    │   ├── components/         # Navbar, PostCard, ProtectedRoute, Spinner
    │   ├── pages/               # Login, Register, Feed, Explore, Profile, etc.
    │   └── App.jsx
    └── .env.example
```

## Setup

### Prerequisites

- Node.js 18+
- MongoDB running locally (or a MongoDB Atlas connection string)

### 1. Backend

```bash
cd backend
cp .env.example .env      # edit MONGO_URI / JWT_SECRET if needed
npm install
npm run dev                # starts on http://localhost:5000
```

`.env` values:

| Key | Description |
|---|---|
| `PORT` | API port (default 5000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Any long random string |
| `JWT_EXPIRES_IN` | Token lifetime, e.g. `7d` |
| `CLIENT_URL` | Frontend origin, for CORS (default `http://localhost:5173`) |

If you don't have MongoDB installed locally, either:
- Install it: https://www.mongodb.com/docs/manual/installation/, or
- Use a free MongoDB Atlas cluster and paste its connection string into `MONGO_URI`.

### 2. Frontend

In a second terminal:

```bash
cd frontend
cp .env.example .env       # defaults already point at localhost:5000
npm install
npm run dev                 # starts on http://localhost:5173
```

Open `http://localhost:5173`, register an account, and start posting. Register a second account (in an incognito window) to test following, feeds, and comments between two users.

## API Overview

| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Current user (requires token) |
| GET | `/api/users/:username` | Profile + their posts |
| PUT | `/api/users/profile/me` | Update name/bio/avatar |
| POST | `/api/users/:id/follow` | Follow/unfollow toggle |
| GET | `/api/users/search?q=` | Search usernames |
| GET | `/api/users/suggested` | Suggested accounts to follow |
| POST | `/api/posts` | Create post (multipart image + caption) |
| GET | `/api/posts/feed` | Posts from people you follow |
| GET | `/api/posts/explore` | All posts, newest first |
| GET | `/api/posts/:id` | Single post with comments |
| DELETE | `/api/posts/:id` | Delete your own post |
| POST | `/api/posts/:id/like` | Like/unlike toggle |
| POST | `/api/posts/:id/comments` | Add a comment |
| DELETE | `/api/posts/comments/:commentId` | Delete a comment (author or post owner) |

All routes except register/login require an `Authorization: Bearer <token>` header, which the frontend attaches automatically once you're logged in.

## Ideas to extend it (good for a final-year report's "future work" section)

- Direct messages (Socket.io for realtime)
- Stories (24h expiring posts)
- Notifications (likes/comments/follows)
- Infinite scroll / pagination in the UI (backend already supports `page`/`limit`)
- Image resizing/optimization on upload (sharp)
- Cloud storage for images (S3/Cloudinary) instead of local disk
- Post editing, hashtags, multi-image posts
