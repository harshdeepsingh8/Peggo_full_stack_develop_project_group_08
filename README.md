# PeGGo

## Project Team

### Team Name

Group 08

### Team Members

- Lovedeep Singh
- Harshdeep Singh

## Project Description

PeGGo is a Winnipeg transit tracking application that helps users access useful transit information.

## User Stories

- As a user, I want to view nearby bus stops so that I can find a convenient place to catch a bus.
- As a user, I want to view bus routes so that I can see route information.
- As a user, I want to save favourite routes or trips so that I can easily access them again.

## Local Setup

### Requirements

- Node.js and npm
- Docker
- Clerk account

### Install Dependencies

From the project root, run:

```bash
npm install
```

### Frontend Environment Variables

Create a `.env` file inside `apps/frontend`.

```env
VITE_API_BASE_URL=http://localhost:3000
VITE_CLERK_PUBLISHABLE_KEY=<your-clerk-publishable-key>
```

### Backend Environment Variables

Create a `.env` file inside `apps/backend`.

```env
PORT=3000
FRONTEND_URL=http://localhost:5173
DATABASE_URL=postgresql://postgres:password@localhost:5433/peggo
CLERK_PUBLISHABLE_KEY=<your-clerk-publishable-key>
CLERK_SECRET_KEY=<your-clerk-secret-key>
```

Get the Clerk API keys from the Clerk dashboard.
Use keys from the same Clerk application for both the
frontend and backend.

Do not commit the `.env` files to GitHub.

### Database Setup

From the project root, start PostgreSQL:

```bash
docker compose up -d
```

Apply the database migrations:

```bash
cd apps/backend
npx prisma migrate deploy
npx prisma generate
npx prisma db seed
cd ../..
```

### Run the Application

From the project root, run:

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:3000

### Authentication

Users can register, sign in and sign out using Clerk.
Signed-in users can add and remove their own favourite
bus routes. Each user has separate favourite routes
stored in PostgreSQL.

Guests can view bus routes without signing in.
Favourite routes require authentication.