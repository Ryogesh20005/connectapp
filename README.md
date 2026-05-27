# ConnectChat

A full‑stack real‑time chat application built with React, Tailwind CSS, Node.js, Express, MongoDB Atlas, JWT authentication and Socket.IO.

## Features
- Secure sign‑up / login with JWT and bcrypt
- One‑to‑one and group chats
- Real‑time messaging, typing indicators, read receipts
- Emoji picker, image/file uploads, message edit/delete
- Dark mode, responsive design, smooth animations
- Deployable on Vercel (frontend) and Render (backend)

## Tech Stack
**Frontend**: React 18, TypeScript, Vite, Tailwind CSS, React Router, Axios, Socket.IO client
**Backend**: Node.js, Express, TypeScript, Mongoose, JWT, bcryptjs, Socket.IO, Multer
**Database**: MongoDB Atlas

## Project Structure
```
connectchat/
├─ frontend/           # React app
│  ├─ src/
│  │  ├─ components/
│  │  ├─ pages/
│  │  ├─ context/
│  │  ├─ hooks/
│  │  ├─ services/
│  │  ├─ socket/
│  │  └─ layouts/
│  └─ tailwind.config.ts
└─ backend/            # Express API
   ├─ src/
   │  ├─ config/
   │  ├─ controllers/
   │  ├─ middleware/
   │  ├─ models/
   │  ├─ routes/
   │  ├─ sockets/
   │  └─ server.ts
```

## Prerequisites
- Node.js ≥ 20
- npm or yarn
- MongoDB Atlas account
- Vercel account (frontend)
- Render account (backend)

## Setup (Local Development)
1. **Clone the repo**
   ```bash
   git clone <repo-url> ConnectChat && cd ConnectChat
   ```
2. **Frontend**
   ```bash
   cd frontend
   npm install
   cp .env.example .env   # Fill VITE_BACKEND_URL with your local backend URL
   npm run dev
   ```
3. **Backend**
   ```bash
   cd ../backend
   npm install
   cp .env.example .env   # Add MONGODB_URI and JWT_SECRET
   npm run dev   # Starts on http://localhost:5000
   ```
4. Open `http://localhost:5173` in a browser.

## Deployment
### Frontend (Vercel)
- Connect the `frontend` folder to Vercel.
- Set the environment variable `VITE_BACKEND_URL` to your Render backend URL.
- Enable **Instant Rollbacks** and **Automatic Builds**.

### Backend (Render)
- Create a new Web Service in Render pointing to the `backend` directory.
- Set build command `npm install && npm run build` and start command `npm start`.
- Add the same env vars as in `.env.example`.
- Attach the MongoDB Atlas connection string.

## License
MIT
