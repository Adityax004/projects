# Fitness Tracker Pro (MERN Stack)

A comprehensive Fitness Tracker Web Application built with the MERN stack. Features secure authentication, workout tracking, progress visualization, and an admin dashboard.

## 🚀 Features

*   **Authentication & Security**
    *   JWT Authentication with Access Control
    *   Email Verification & Password Reset Flows
    *   Secure Password Hashing (bcrypt)
    *   Rate Limiting on sensitive endpoints

*   **Workout Management**
    *   Create, Read, Update, Delete (CRUD) Workouts
    *   Log detailed exercises (Sets, Reps, Weight)
    *   Use Pre-built Workout Templates (Push, Pull, Legs, etc.)
    *   Workout Notes & Type Categorization

*   **Health & Progress Tracking**
    *   Daily Activity Log (Steps, Water, Sleep, Calories)
    *   Interactive Visual Charts (Recharts)
    *   Workout Streaks Calculation
    *   BMI Calculator & Health Status

*   **Admin Dashboard**
    *   User Management (Promote/Demote, Delete)
    *   System Statistics
    *   Audit Logs for security events

## 🛠️ Tech Stack

**Frontend:**
*   React (Vite)
*   Tailwind CSS (Styling)
*   Recharts (Data Visualization)
*   React Hook Form (Form Handling)
*   Axios (API Requests)

**Backend:**
*   Node.js & Express
*   MongoDB & Mongoose
*   Nodemailer (Email Services)
*   JSON Web Tokens (JWT)

## 📦 Setup Instructions

### Prerequisites
*   Node.js (v16+)
*   MongoDB (Local or Atlas URI)

### 1. Clone & Install Dependencies

\`\`\`bash
# Root directory
cd fitness-tracker

# Install Server Dependencies
cd server
npm install

# Install Client Dependencies
cd ../client
npm install
\`\`\`

### 2. Configure Environment Variables

Create \`server/.env\` file:

\`\`\`env
PORT=5000
MONGO_URI=mongodb://localhost:27017/fitness-tracker
JWT_SECRET=your_super_secret_jwt_key
CLIENT_URL=http://localhost:5173

# Email Configuration (e.g., Gmail App Password)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
FROM_NAME=FitnessTracker
\`\`\`

Create \`client/.env\.local\` file (optional, defaults used in code):

\`\`\`env
VITE_API_URL=http://localhost:5000/api
\`\`\`

### 3. Run the Application

**Start Backend:**
\`\`\`bash
cd server
npm run dev
\`\`\`

**Start Frontend:**
\`\`\`bash
cd client
npm run dev
\`\`\`

Access the app at \`http://localhost:5173\`

## 📝 API Documentation

### Auth
*   `POST /api/auth/register` - Create account
*   `POST /api/auth/login` - Login & Get Token
*   `GET /api/auth/verify-email?token=...` - Verify Account
*   `POST /api/auth/forgot-password` - Request Reset Link

### Workouts
*   `GET /api/workouts` - Get all user workouts
*   `POST /api/workouts` - Create workout
*   `GET /api/workouts/templates` - Get workout templates

### Activity
*   `GET /api/activity` - Get activity history
*   `POST /api/activity` - Log daily activity

### Admin
*   `GET /api/admin/users` - List all users
*   `GET /api/admin/logs` - View audit logs

## 🏗️ Folder Structure

\`\`\`
fitness-tracker/
├── client/          # React Frontend
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── api/
└── server/          # Node.js Backend
    ├── src/
    │   ├── config/
    │   ├── controllers/
    │   ├── middleware/
    │   ├── models/
    │   └── routes/
\`\`\`
