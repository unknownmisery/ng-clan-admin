# NG Clan Admin Dashboard

A full-stack admin dashboard for NG Clan built with React, Next.js, Node.js, Express, and MongoDB.

---

## 🚀 How to Run

### Step 1 — Install MongoDB
Make sure MongoDB is installed and running on your machine.
Download: https://www.mongodb.com/try/download/community

### Step 2 — Setup Backend
Open terminal and run:
```
cd backend
npm install
node server.js
```
You should see:
✅ MongoDB Connected
🚀 Server running on port 5000

### Step 3 — Create Admin Account (run once)
Open a new terminal and run:
```
curl -X POST http://localhost:5000/api/auth/setup \
  -H "Content-Type: application/json" \
  -d "{\"username\": \"NYREXX\", \"password\": \"Wrong Password\"}"
```

Or use Postman/Thunder Client:
- POST http://localhost:5000/api/auth/setup
- Body: { "username": "NYREXX", "password": "Wrong Password" }

### Step 4 — Setup Frontend
Open another terminal and run:
```
cd frontend
npm install
npm run dev
```

### Step 5 — Open Dashboard
Go to: http://localhost:3000/admin/login
Username: NYREXX
Password: Wrong Password

---

## 📁 Project Structure

```
ng-clan-admin/
├── backend/
│   ├── models/         (MongoDB schemas)
│   ├── routes/         (API endpoints)
│   ├── middleware/     (JWT auth)
│   ├── server.js
│   └── .env
└── frontend/
    ├── pages/
    │   └── admin/      (login, dashboard, announcements, tournaments, leaderboard)
    ├── components/     (Sidebar, Layout)
    ├── styles/
    └── utils/          (API helper)
```

---

## 🔗 API Endpoints

### Auth
- POST /api/auth/setup - Create admin (once)
- POST /api/auth/login - Login

### Announcements
- GET /api/announcements - Public (published only)
- GET /api/announcements/all - Admin (all)
- POST /api/announcements - Create
- PUT /api/announcements/:id - Update
- DELETE /api/announcements/:id - Delete

### Tournaments
- GET /api/tournaments - All
- POST /api/tournaments - Create
- PUT /api/tournaments/:id - Update
- DELETE /api/tournaments/:id - Delete

### Leaderboard
- GET /api/leaderboard - All players sorted by points
- POST /api/leaderboard - Add player
- PUT /api/leaderboard/:id - Update player
- DELETE /api/leaderboard/:id - Remove player

---

## New Gods 几弓× 🔥
