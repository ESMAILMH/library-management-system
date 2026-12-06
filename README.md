# 📚 Library Management System

A full-stack web application for managing a library: book catalogue with cover images, categories, members, and the borrowing and returning workflow, with separate roles for **admins**, **librarians** and **users**.

## ✨ Features

- 🔐 Authentication with **JWT** and hashed passwords (**bcrypt**)
- 👥 Role-based access: Admin · Librarian · User
- 📖 Book catalogue with categories and cover images (uploaded to **Cloudinary**)
- 🔄 Borrowing and returning of books
- ✉️ Email notifications via **Nodemailer**

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React · Vite |
| Backend | Node.js · Express |
| Database | MongoDB · Mongoose |
| Services | Cloudinary (images) · Nodemailer (email) |

## 📁 Project Structure

```
backend/
  config/        configuration (database, services)
  controller/    request handlers
  middlewares/   auth and role checks
  model/         Mongoose models
  routes/        admin, books, category, home, librarian, user
  schemas/       validation schemas
  utils/         helpers
frontend/        React + Vite client
```

## 🚀 Getting Started

```bash
# Backend
cd backend
npm install
# create a .env file with your MongoDB URI, JWT secret,
# Cloudinary keys and SMTP settings
npm start

# Frontend
cd ../frontend
npm install
npm run dev
```

> ⚠️ Never commit your `.env` file. It is already excluded in `.gitignore`.
