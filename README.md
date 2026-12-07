# Smart Grocery List & Inventory Manager

A professional, full-stack MERN application for intelligent grocery and inventory management. Built as a portfolio-ready student project with real MongoDB Atlas persistence, secure authentication, smart shopping lists, expiry/low-stock alerts, PWA offline support, and comprehensive testing.

## Features

- User registration & login with JWT authentication and bcrypt password hashing
- Grocery inventory CRUD with images, barcodes, categories, and stock tracking
- Quantity increase/decrease with stock history
- Low-stock detection (`quantity <= minStock`) and expiry monitoring
- Smart shopping list generation from low-stock items, manual entry, and recipes
- Recipe management with ingredient availability comparison
- Shared household inventories with role-based access (Owner, Admin, Member)
- Secure invitation workflow for household members
- Dashboard analytics with Recharts (inventory distribution, spending, stock status)
- Barcode scanner with manual fallback
- Receipt scanner with OCR extraction and user verification
- Reports with CSV export and print-friendly views
- Profile & settings (theme, currency, notifications)
- Progressive Web App (installable, offline support, sync on reconnect)
- Responsive design (mobile, tablet, desktop)

## Technology Stack

**Frontend:** React, Vite, Tailwind CSS, React Router DOM, Axios, Recharts, Lucide React, React Hook Form, Zod, React Hot Toast, Vite PWA plugin

**Backend:** Node.js, Express.js, Mongoose, JWT, bcryptjs, dotenv, CORS, Helmet, express-rate-limit, Multer

**Database:** MongoDB Atlas (`smart_grocery_db`)

**Testing:** Vitest, React Testing Library, Supertest, Playwright

## Folder Structure

```
Smart-Grocery-Inventory-Manager/
├── client/          # React frontend (Vite + Tailwind)
├── server/          # Express backend
├── docs/            # Documentation
├── scripts/         # Seed scripts
├── .github/workflows/tests.yml
├── package.json     # Root scripts
└── README.md
```

## Installation

1. Clone the repository.
2. Install dependencies: `npm run install:all`
3. Create `server/.env` from `server/.env.example` and add your MongoDB Atlas URI and JWT secret.
4. Create `client/.env` from `client/.env.example`.
5. Run: `npm run dev` (starts client on 5173 and server on 5000).

## MongoDB Atlas Setup

1. Create a free cluster at https://www.mongodb.com/cloud/atlas.
2. Create database `smart_grocery_db`.
3. Add your IP to the network access list.
4. Create a database user and copy the connection string.
5. Paste it into `server/.env` as `MONGODB_URI`.

## Environment Configuration

**server/.env**
```
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

**client/.env**
```
VITE_API_URL=http://localhost:5000/api
```

## Demo Credentials

After running the seeder (`npm run seed`):
- Email: `demo@example.com`
- Password: `Demo1234!`

## Scripts

- `npm run dev` — run client and server concurrently
- `npm run dev:client` — run Vite dev server
- `npm run dev:server` — run Express server
- `npm run build` — build client for production
- `npm run test` — run server and client tests
- `npm run test:server` — backend tests
- `npm run test:client` — frontend tests
- `npm run test:e2e` — Playwright end-to-end tests
- `npm run lint` — lint both client and server
- `npm run seed` — seed demo data (development only)

## Security

- Passwords hashed with bcryptjs (10 rounds)
- JWT authentication with expiry
- Authorization middleware with household membership checks
- Rate limiting, Helmet, CORS restrictions
- File upload restrictions (type + size)
- No plaintext passwords or secrets stored

## PWA

The app is installable as a PWA. Offline changes are queued and synced when connectivity returns. Private API responses and auth secrets are never cached.

## Testing

Run `npm run test` for backend and frontend tests. End-to-end tests use Playwright. Results are documented in `docs/testing-report.md`.

## Documentation

- `docs/architecture.md`
- `docs/database-design.md`
- `docs/api-documentation.md`
- `docs/installation-guide.md`
- `docs/testing-report.md`
- `docs/user-guide.md`

## Future Enhancements

- Real barcode product lookup via external API
- Real OCR service for receipt scanning
- Push notifications
- Dark mode persistence across devices
- Multi-household support

## Author

Smart Grocery List & Inventory Manager — MERN Stack Portfolio Project
