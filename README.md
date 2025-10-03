# Backend API (Express + Drizzle + PostgreSQL)
-This backend provides authentication and CRUD APIs for Campaigns and Leads used by the Next.js frontend.
## Stack
- Express
- PostgreSQL
- Drizzle ORM
- Zod
- JWT (httpOnly cookie)
## Prerequisites
- Node.js 18+
- Docker (optional, for Postgres)
## Setup
-2) Start PostgreSQL locally
-3) Install deps
npm install
-4) Generate and run migrations
npm run db:generate
npm run db:migrate
-5) Seed demo data
npm run seed
-6) Start the dev server
npm run dev
## Auth
- POST /api/auth/sign-up { email, name, password }
- POST /api/auth/sign-in { email, password }
- POST /api/auth/sign-out
- GET /api/auth/session
## Campaigns (protected)
- GET /api/campaigns?status=all|active|paused|completed&sort=createdAt.desc
- GET /api/campaigns/:id
- POST /api/campaigns
- PATCH /api/campaigns/:id
- DELETE /api/campaigns/:id
## Leads (protected)
- GET /api/leads?limit=20&cursor=<ISODate>&q=<search>&status=all|pending|...
- GET /api/leads/:id
- POST /api/leads
- PATCH /api/leads/:id
- DELETE /api/leads/:id
