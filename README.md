NGO Registration and Donation Management System 💙

# Project Description

This project implements a backend-centric NGO Registration and Donation Management System with a strong focus on data integrity, payment transparency, and ethical handling of user information.

The core problem addressed is the tight coupling of user registration with donation completion in many NGO platforms, which often leads to loss of user data and unclear payment records. This system explicitly decouples registration from donation, while still maintaining accurate tracking of all donation attempts.

# Core Design Principles 🧠

Registration must persist independently of payments

All donation attempts must be tracked

Payment success must be backend-authoritative

No client-driven or forced payment success

Clear separation of concerns in data models

# Architecture Overview 🏗️

The system follows a role-based RESTful backend architecture. User: Can register, optionally donate, and view personal data

Admin: Can monitor registrations and donation activity
Backend Components Authentication & Authorization Layer (JWT + middleware Business Logic Layer (controllers / services) Persistence Layer (MongoDB models)

# Tech Stack ⚙️

Backend: Node.js, Express

Database: MongoDB

Authentication: JWT

Frontend: React

Payments: Simulated / Sandbox gateway logic

# User Flow (Backend Perspective) 👤

Registration- User submits registration request. Backend creates a User and Registration record. Registration is persisted regardless of future donation actions

Donation-User initiates a donation request. Backend creates:

A Donation record

A corresponding PaymentAttempt with status pending

Payment status is updated only via backend verification logic

User Access-Fetch registration details.

Fetch donation history and payment statuses

# Admin Flow 🧑‍💼

Registration Management - Retrieve all registered users

Filter registration data

Export registration records

Donation Management - View all donations and payment attempts

Track payment status transitions

View aggregated donation metrics

# Local Setup Guide 🚀

Make sure you have:

Node.js (v16+ recommended)

MongoDB (local or Atlas)

Git
 
# Backend Setup

```bash
# Clone the repository
git clone https://github.com/Manavb29/NGO-Campaign-and-Donation-System
cd backend

# Install dependencies
npm install

# Create environment file
touch .env

# Create a .env file with your configuration
cat > .env << EOF
MONGODB_URI=mongodb://localhost:27017/ngo-system
JWT_SECRET=your-secret-key-here
PORT=5000
EOF

# Start the backend server
npm start

# For development with auto-reload
npm run dev
```

# Frontend Setup

```bash
cd frontend
npm install
npm start

# Frontend will start at
http://localhost:3000
```

# Deliverables
Backend with role-based access control

Frontend for user and admin interaction

Video demonstration of system flow

Project report covering:

System architecture

Database schema

Design decisions and assumptions