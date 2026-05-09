# 🔐 Authentication & Authorization System

A secure backend for a learning platform with JWT-based authentication and role-based authorization.

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express.js | Web framework |
| MongoDB + Mongoose | Database & ODM |
| JWT | Token-based auth |
| bcryptjs | Password hashing |

---

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd auth-system
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
```bash
cp .env.example .env
```
Edit `.env` and fill in your values:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/auth_system
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
```

### 4. Start MongoDB
Make sure MongoDB is running locally:
```bash
mongod
```
Or use a MongoDB Atlas connection string in `MONGO_URI`.

### 5. Run the server
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server will start at `http://localhost:5000`

---

## 📌 API Endpoints

### Auth Routes (`/api/auth`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Login and get token |

### User Routes (`/api/users`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/users/profile` | Student + Admin | View own profile |
| PUT | `/api/users/profile` | Student + Admin | Update own profile |
| GET | `/api/users` | Admin only | View all users |
| GET | `/api/users/:id` | Admin only | View any user by ID |
| DELETE | `/api/users/:id` | Admin only | Delete any user |

---

## 📨 Sample Requests & Responses

### 1. Register a Student

**Request:**
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "password": "alice123",
  "role": "student"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully.",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64abc123...",
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "role": "student"
  }
}
```

---

### 2. Login

**Request:**
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "alice@example.com",
  "password": "alice123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful.",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64abc123...",
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "role": "student"
  }
}
```

---

### 3. View Own Profile (Student or Admin)

**Request:**
```http
GET /api/users/profile
Authorization: Bearer <your_token>
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "_id": "64abc123...",
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "role": "student",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### 4. Update Own Profile (Student or Admin)

**Request:**
```http
PUT /api/users/profile
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "name": "Alice Smith"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Profile updated successfully.",
  "user": {
    "_id": "64abc123...",
    "name": "Alice Smith",
    "email": "alice@example.com",
    "role": "student"
  }
}
```

---

### 5. Get All Users (Admin Only)

**Request:**
```http
GET /api/users
Authorization: Bearer <admin_token>
```

**Response (200):**
```json
{
  "success": true,
  "count": 2,
  "users": [
    { "_id": "...", "name": "Alice", "email": "alice@example.com", "role": "student" },
    { "_id": "...", "name": "Bob Admin", "email": "bob@example.com", "role": "admin" }
  ]
}
```

---

### 6. Delete a User (Admin Only)

**Request:**
```http
DELETE /api/users/64abc123
Authorization: Bearer <admin_token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "User \"Alice Johnson\" deleted successfully."
}
```

---

### ❌ Error Responses

**No token provided (401):**
```json
{ "success": false, "message": "Access denied. No token provided." }
```

**Student accessing admin route (403):**
```json
{ "success": false, "message": "Access forbidden. Required role: admin." }
```

**Wrong credentials (401):**
```json
{ "success": false, "message": "Invalid email or password." }
```

---

## 🏗 Project Structure

```
auth-system/
├── config/
│   └── generateToken.js     # JWT token generator
├── controllers/
│   ├── authController.js    # register, login logic
│   └── userController.js    # user CRUD logic
├── middleware/
│   └── authMiddleware.js    # protect + authorize middleware
├── models/
│   └── User.js              # Mongoose schema with bcrypt
├── routes/
│   ├── authRoutes.js        # /api/auth/*
│   └── userRoutes.js        # /api/users/*
├── .env.example
├── package.json
├── README.md
└── server.js                # entry point
```
