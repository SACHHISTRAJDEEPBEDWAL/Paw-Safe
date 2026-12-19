# 🐾 PawSafe Rescue - Pet Care & Animal Rescue Support Platform

> **Student:** Sachhist Rajdeep Bedwal (Ricky) — ID: 25112515  
> **Course:** BCA — Web Development Assignment  
> **Topic:** #9 - Pet Care and Animal Rescue Support Platform  
> **Institution:** CHRIST (Deemed to be University), Pune Lavasa Campus

## 📋 Overview

PawSafe Rescue is a comprehensive full-stack web application that connects animal rescue operations, adoption processes, and community support. Built with React + Vite frontend and Node.js + Express backend, powered by MySQL database.

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS, React Router v6 |
| Backend | Node.js, Express.js |
| Database | MySQL 8.0 (XAMPP) |
| Payments | Razorpay (test mode) |
| Auth | JWT + bcrypt |
| File Upload | Multer + Cloudinary |
| Real-time | Socket.io |
| Email | Nodemailer |
| Styling | Tailwind CSS + Custom CSS Variables |

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- XAMPP (for MySQL)
- npm

### Setup

```bash
# 1. Clone and install (root, backend and frontend)
git clone https://github.com/SACHHISTRAJDEEPBEDWAL/Paw-Safe.git
cd Paw-Safe
npm run install:all

# 2. Configure the backend
cp backend/.env.example backend/.env
# set JWT_SECRET; the DB defaults already match XAMPP

# 3. Create the database
# Start MySQL in XAMPP, then import database/schema.sql
# (phpMyAdmin > Import, or: mysql -u root < database/schema.sql)

# 4. Seed sample data
cd backend
npm run seed

# 5. Run frontend and backend together
cd ..
npm run dev
```

Email, Cloudinary and Razorpay are optional. Without Cloudinary, uploaded images are saved to `backend/uploads/`. Set `OVERRIDE_EMAIL` while testing so every notification goes to your own inbox instead of the seeded users.

Already have a database from an older version? Run `node ../migrate-content.js` from the `backend` folder to add the community submissions table.

### URLs
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Health Check: http://localhost:5000/api/health

### Demo Accounts (Password: `Password123!`)
| Role | Email |
|------|-------|
| Admin | admin@pawsafe.com |
| Employee | priya@pawsafe.com |
| Volunteer | rahul@pawsafe.com |
| Visitor | ananya@pawsafe.com |

## 📱 Features

### Public
- ✅ Homepage with hero, stats, features, success stories
- ✅ Browse adoptable pets with filters
- ✅ Emergency rescue request
- ✅ Lost & found reports
- ✅ Donation page

### Role-Based Dashboards
- 🛡️ **Admin** — Full analytics, user/pet/rescue/adoption management
- 👷 **Employee** — Pet management, adoption review, rescue cases
- 🦸 **Volunteer** — Rescue missions, availability, leaderboard
- 🏠 **Visitor** — Browse pets, apply for adoption, donate

### Technical
- 🔐 JWT authentication with role-based access
- 📧 Email notifications (Nodemailer)
- 📁 Image upload (Multer/Cloudinary)
- 🔄 Real-time updates (Socket.io)
- 📊 Analytics dashboard (Recharts)
- 📱 Fully responsive design
- 🔒 SQL injection prevention (prepared statements)
- ⚡ Rate limiting & security headers

## 🤖 AI Tool Usage

### Tools Used
- **Google Antigravity AI** — Project scaffolding, code generation, architecture design
- **Claude (Anthropic)** — Planning, specification refinement

### AI vs Manual Split
- **100% Manual:** Database schema design, security configurations, business logic decisions
- **AI-Assisted:** Component boilerplate, API route patterns, CSS design system
- **100% AI:** Email templates, documentation, seed data generation

```javascript
// ========================================
// AI-GENERATED CODE markers are used throughout
// the codebase for transparency
// ========================================
```

## 📄 License

MIT © 2026 Sachhist Rajdeep Bedwal
