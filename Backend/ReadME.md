# Backend Developer Intern Assignment

Scalable REST API with Authentication & Task Management using MERN Stack.

## Tech Stack
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- React.js

## Features
- User Registration & Login
- JWT Authentication
- Protected Routes
- CRUD Operations for Tasks
- Basic React Frontend

## Backend Setup

1. Go to backend folder
   cd backend

2. Install dependencies
   npm install

3. Create .env file

   MONGO_URI=your_mongodb_url  
   JWT_SECRET=your_secret

4. Run server
   npx nodemon src/server.js

Backend runs on:
http://localhost:5000

## Frontend Setup

1. Go to frontend folder
   cd frontend

2. Install dependencies
   npm install

3. Start app
   npm start

Frontend runs on:
http://localhost:3000

## API Endpoints

Auth:
POST /api/auth/register  
POST /api/auth/login  

Tasks:
POST /api/tasks  
GET /api/tasks  
PUT /api/tasks/:id  
DELETE /api/tasks/:id  

All task routes require JWT token.

## Scalability Note
Project follows MVC structure. Can scale by adding caching (Redis), load balancer, and separating services into microservices later.

