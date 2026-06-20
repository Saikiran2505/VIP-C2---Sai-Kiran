# ShopEZ — MERN Stack E-Commerce App

## Project Structure

```
ShopEZ/
├── client/                  # React + Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page-level components
│   │   ├── assets/          # Images, fonts, etc.
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env                 # VITE_API_URL
│   ├── vite.config.js
│   └── package.json
│
└── server/                  # Express + Mongoose backend
    ├── config/
    │   └── db.js            # MongoDB connection
    ├── controllers/         # Route handler logic
    ├── middleware/          # Auth, error handlers
    ├── models/              # Mongoose schemas
    ├── routes/              # Express routers
    ├── .env                 # Secrets (never commit)
    └── index.js             # App entry point
```

## Quick Start

### Server
```bash
cd server
npm install
npm run dev
```

### Client
```bash
cd client
npm install
npm run dev
```

## Sessions
- **Session 1** ✅ Project setup, MongoDB connection, folder structure
- Session 2 — User authentication (JWT)
- Session 3 — Product model & CRUD API
- ...
