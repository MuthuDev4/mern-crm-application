🚀 MERN CRM Application

A full-stack Customer Relationship Management (CRM) application developed using the MERN Stack.
This project demonstrates complete frontend–backend integration, authentication, and database operations.

📌 Objective

To build a CRM system where users can:

Register and log in securely

Add customer details

View customer records

Store and retrieve data from MongoDB

This project is developed as part of an academic MERN integration assignment.

🧰 Technology Stack
Frontend

React.js

React Router DOM

Axios

CSS (custom styling)

Backend

Node.js

Express.js

MongoDB

Mongoose

JWT (Authentication)

bcryptjs (Password hashing)

⚙️ Application Features

User registration with encrypted passwords

User login with JWT authentication

Add customer details (name, email, phone)

Display customer list

REST API communication

MongoDB database integration

Clean UI with reusable components

🗂️ Project Structure
mern-crm-application
│
├── client/                  # Frontend (React)
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── server/                  # Backend (Node + Express)
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   └── package.json
│
└── README.md

🔐 Authentication Flow

User registers with name, email, and password

Password is hashed using bcrypt

User logs in using email and password

JWT token is generated on successful login

Authenticated users can access customer APIs

🗄️ Database Design
User Collection

name

email (unique)

password (hashed)

Customer Collection

name

email

phone
