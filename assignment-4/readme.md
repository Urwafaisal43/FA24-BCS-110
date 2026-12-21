
# Web Technologies - Assignment 4

**Name:** Urwa Faisal
**Roll No:** FA24-BCS-110

## Project Description

This project is a full-stack e-commerce website based on
the same reference website (Limelight) used in Assignment 2.

The frontend is connected to a Node.js and Express backend
with MongoDB as the database.

## Technologies Used

- HTML
- CSS
- Bootstrap
- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- express-session

## Features

- Products retrieved from MongoDB
- Individual product details
- Shopping cart and quantity management
- User registration and login
- Password hashing
- Session-based authentication
- Protected order placement
- Orders stored in MongoDB
- Logout functionality

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get a single product |
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Login |
| POST | /api/auth/logout | Logout |
| GET | /api/auth/status | Check login status |
| POST | /api/orders | Place an order |

## Database

Database name: limelight

Collections:

- products
- users
- orders

MongoDB must be running locally on port 27017.

## How to Run

1. Open the assignment-4 folder.
2. Open the terminal.
3. Run the following commands:

   cd server
   npm install
   node seed.js
   node server.js

4. Open http://localhost:3000 in the browser.

Run seed.js for initial product setup.

## Reference Website

https://www.limelight.pk/

The same reference website was used in Assignment 2.
