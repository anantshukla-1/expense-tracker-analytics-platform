# Finance Tracker & Analytics Platform

A full-stack personal finance management web application built using the MERN stack (MongoDB, Express.js, React, Node.js). Users can track daily income and expenses, filter records by time frames, view category-wise financial summaries, and export transaction reports to Excel.

## Features

- **User Authentication:** Secure signup, login, and protected routes using JWT (JSON Web Tokens) and password hashing.
- **Income & Expense Management:** Add, view, and delete income and expense entries with category and date details.
- **Dashboard Analytics:** Overview cards showing total balance, total income, total expenses, gauge indicators, and recent transactions.
- **Time-Frame Filtering:** Filter financial data across custom date ranges and time periods.
- **Excel Report Export:** Download income and expense records in `.xlsx` format for offline record keeping.
- **User Profile:** View and manage account details.

## Tech Stack

- **Frontend:** React (Vite), JavaScript (ES6+), CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT & bcrypt
- **Utilities:** Excel export (`xlsx`)

## Project Structure

```text
PROJECT-Finance-Tracker-Analytics-Platform/
├── backend/
│   ├── src/
│   │   ├── config/          # Database connection (db.js)
│   │   ├── controllers/     # Auth, dashboard, income & expense logic
│   │   ├── middleware/      # JWT authentication middleware
│   │   ├── models/          # Mongoose schemas (User, Income, Expense)
│   │   ├── routes/          # Express API routes
│   │   ├── utils/           # Date filtering helpers
│   │   └── app.js           # Express app configuration
│   ├── .env.example         # Sample environment variables
│   ├── package.json
│   └── server.js            # Server entry point
├── frontend/
│   ├── src/
│   │   ├── assets/          # Styles, colors, and static assets
│   │   ├── components/      # Reusable UI cards, layout, navbar, sidebar, forms
│   │   ├── pages/           # Dashboard, Income, Expense, and Profile pages
│   │   ├── utils/           # Excel export helper functions
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
└── README.md


## API Endpoints

### Auth Routes (`/api/auth`)
- `POST /register` — Register a new user
- `POST /login` — Authenticate user and return JWT token

### Dashboard Routes (`/api/dashboard`)
- `GET /` — Fetch overall financial summary, totals, and recent transactions

### Income Routes (`/api/income`)
- `POST /` — Add a new income record
- `GET /` — Get all income records (supports date filtering)
- `DELETE /:id` — Delete an income entry

### Expense Routes (`/api/expense`)
- `POST /` — Add a new expense record
- `GET /` — Get all expense records (supports date filtering)
- `DELETE /:id` — Delete an expense entry


## Local Setup & Installation

### 1. Clone the repository
```bash
git clone [https://github.com/anantshukla-1/finance-tracker-analytics-platform.git]
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file inside `backend/` using `.env.example` as reference:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```
Start the backend server:
```bash
npm start
```

### 3. Frontend Setup
Open a new terminal in the root folder:
```bash
cd frontend
npm install
npm run dev
```


## Screenshots

### Dashboard Overview
![Dashboard Overview](screenshots/dashboard.png)

### Financial Gauges & Category Breakdown
![Analytics Gauges](screenshots/analytics-gauges.png)

### Daily Expense Trends & Excel Export
![Expense Trends](screenshots/expenses-chart.png)

### Daily Income Trends
![Income Trends](screenshots/income-chart.png)

### User Authentication
![Login Page](screenshots/login.png)