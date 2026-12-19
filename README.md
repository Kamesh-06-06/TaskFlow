# TaskFlow — AI-Powered Task Management System

TaskFlow is a full-stack task management application built with **React + Vite + Tailwind CSS**, **Node.js + Express**, **MySQL**, and **Google Gemini AI**.

## Prerequisites

- Node.js 18+
- MySQL Server 8+
- A Google Gemini API key

## 1. Environment Configuration

Copy `backend/.env.example` to `backend/.env` and fill in your credentials:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=taskflow_db

JWT_SECRET=replace_with_a_long_random_secret_key
JWT_EXPIRES_IN=7d

GEMINI_API_KEY=your_google_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

`frontend/.env` is preconfigured with `VITE_API_URL=http://localhost:5000/api`.

## 2. Database Setup

Make sure your MySQL server is running (on Windows, start the **MySQL80** service in `services.msc` or run `Start-Service MySQL80` in an Administrator PowerShell).

Then initialize the database (works on Windows PowerShell, cmd, macOS, and Linux — no `mysql` CLI in `PATH` needed):

```bash
# Create database and tables
npm run db:init

# Or create database, tables, and load sample seed data
npm run db:seed
```

*(Demo account after seeding: `demo@taskflow.app` / `Password123!`)*

## 3. Install & Run

From the project root (`TaskFlow/`):

```bash
# Install dependencies (if not already installed)
npm --prefix backend install
npm --prefix frontend install

# Start backend (port 5000)
npm run dev:backend

# Start frontend (port 5173)
npm run dev:frontend
```

## 4. Verification & Build

```bash
# Backend API tests
npm run test:backend

# Frontend lint & production build
npm run lint:frontend
npm run build:frontend
```
