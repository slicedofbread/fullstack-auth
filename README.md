# Fullstack Auth App

Stack: Vite + React · Express.js · MySQL · JWT

## Setup

### 1. Database
```bash
mysql -u root -p < backend/schema.sql
```

### 2. Backend
```bash
cd backend
cp .env.example .env
# Edit .env sesuai konfigurasi MySQL kamu
npm install
npm run dev
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```

Buka http://localhost:5173

## API Endpoints

| Method | Endpoint         | Auth | Keterangan         |
|--------|-----------------|------|--------------------|
| POST   | /api/auth/register | ✗  | Daftar akun baru   |
| POST   | /api/auth/login    | ✗  | Login & dapat token|
| GET    | /api/user/me       | ✓  | Ambil data user    |
| PATCH  | /api/user/name     | ✓  | Update nama        |
| GET    | /api/health        | ✗  | Cek server         |

## Struktur

```
fullstack-auth/
├── backend/
│   ├── middleware/auth.js   # JWT middleware
│   ├── routes/auth.js       # Register & login
│   ├── routes/user.js       # User endpoints
│   ├── db.js                # MySQL pool
│   ├── server.js            # Entry point
│   ├── schema.sql           # SQL setup
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/axios.js     # Axios instance + interceptor
    │   ├── pages/AuthPage.jsx
    │   ├── pages/Dashboard.jsx
    │   └── App.jsx
    └── vite.config.js
```
