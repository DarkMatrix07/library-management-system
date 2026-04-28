# Library Book Catalog

This project is a complete fullstack implementation of the `Library Book Catalog.pdf` specification. It includes:

- A React frontend for searching books, viewing details, borrowing, returning, and tracking due dates
- An admin panel for catalog CRUD and borrow record monitoring
- A Node.js + Express backend with JWT auth and role-based access control
- A MongoDB database using Mongoose models for users, books, and borrow records

## Project structure

```text
client/   React + Vite frontend
server/   Express + MongoDB backend
```

## Features mapped from the PDF

- Search books by title, author, category, and ISBN
- View detailed information about each book
- Borrow books and automatically calculate due dates
- Return books and restore availability
- User dashboard for borrowed books
- Admin dashboard with inventory and activity monitoring
- Admin book management with create, update, and delete

## Database design

### Users

- `name`
- `email`
- `password`
- `role` (`student` or `admin`)

### Books

- `title`
- `author`
- `category`
- `isbn`
- `description`
- `totalCopies`
- `availableCopies`
- `availabilityStatus`
- `publishedYear`

### BorrowRecords

- `user`
- `book`
- `approvedBy`
- `borrowDate`
- `dueDate`
- `returnDate`
- `status`

## Setup

1. Create `server/.env` from `server/.env.example`
2. Create `client/.env` from `client/.env.example`
3. Add your MongoDB Atlas connection string to `server/.env`
4. Install dependencies in both apps
5. Seed the database
6. Run both servers

## MongoDB

The backend reads its database connection from `server/.env`:

```bash
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/?appName=<app-name>
MONGODB_DB_NAME=library_catalog
```

For local development without Atlas, you can still start MongoDB with Docker and use a local URI:

```bash
docker compose up -d
```

## Commands

### Server

```bash
cd server
npm install
npm run seed
npm run dev
```

### Client

```bash
cd client
npm install
npm run dev
```

## Seeded accounts

- Admin: `admin@library.local` / `password123`
- Student: `student@library.local` / `password123`

## Notes

- The PDF proposes MongoDB, React, and Express, so the implementation follows that architecture.
- Registration currently allows choosing `student` or `admin` because the PDF explicitly includes both roles. In a production app, admin creation should usually be restricted.
