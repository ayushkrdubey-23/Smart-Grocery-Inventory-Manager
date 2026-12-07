# Installation Guide

## Prerequisites

- Node.js >= 18
- npm
- MongoDB Atlas cluster (free tier OK)
- Git

## Steps

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd Smart-Grocery-Inventory-Manager
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Configure environment variables**

   Copy `server/.env.example` to `server/.env` and fill in:
   - `MONGODB_URI` — your MongoDB Atlas connection string
   - `JWT_SECRET` — a strong random secret
   - `CLIENT_URL` — `http://localhost:5173`

   Copy `client/.env.example` to `client/.env`:
   - `VITE_API_URL=http://localhost:5000/api`

4. **Seed demo data (optional, development only)**
   ```bash
   npm run seed
   ```
   Demo credentials: `demo@example.com` / `Demo1234!`

5. **Run the application**
   ```bash
   npm run dev
   ```
   - Client: http://localhost:5173
   - Server: http://localhost:5000

6. **Build for production**
   ```bash
   npm run build
   ```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Run client + server concurrently |
| `npm run dev:client` | Vite dev server |
| `npm run dev:server` | Express server |
| `npm run build` | Production client build |
| `npm run test` | All tests |
| `npm run test:server` | Backend tests |
| `npm run test:client` | Frontend tests |
| `npm run test:e2e` | Playwright E2E |
| `npm run lint` | Lint both sides |
| `npm run seed` | Seed demo data |
