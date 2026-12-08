# Smart Grocery List & Inventory Manager

A full-stack MERN application for managing grocery inventory, shopping lists, and expenses. Built as a portfolio-ready student project with JWT authentication, CRUD inventory management, shopping lists, expense tracking, Recharts analytics, and a reliable local-first storage mode so the app stays usable when the MongoDB backend is unavailable.

## Project Overview

Smart Grocery List & Inventory Manager helps users track grocery items, inventory stock levels, shopping lists, and household expenses. The application calculates dashboard figures and charts exclusively from records entered by the user — no fabricated data is ever shown. When the configured MongoDB database cannot be reached, the application automatically falls back to persistent browser-based local storage (local-first mode), so data entered during a demonstration or daily use is preserved across page refreshes and browser restarts.

## Problem Statement

Households and small-scale buyers need a single place to track what groceries they have in stock, what is running low, what they plan to buy, and how much they are spending. Existing tools often require a reliable cloud connection and can show misleading demo data. This project provides a self-contained application that works whether or not a remote database is reachable, and never presents placeholder or fabricated records as real user activity.

## Project Objectives

- Provide full CRUD management for grocery items, inventory stock, shopping lists, and expenses.
- Calculate dashboard statistics and charts from actual user-entered records only.
- Keep the application usable when the MongoDB Atlas connection is unavailable via a local-first storage mode.
- Persist user data across browser refreshes and restarts.
- Deliver a responsive, navigable interface suitable for a college project demonstration and GitHub portfolio.

## Key Features

- **Authentication:** Registration, login, password-visibility toggle, confirm-password validation, form validation, error messages, logout. A clearly documented local account mode is used when the backend is unavailable.
- **Dashboard:** Live calculations — total grocery items, total inventory quantity, low-stock and out-of-stock counts, shopping-list count, total and monthly expenditure, category distribution, inventory overview, expense analytics. Empty state when no records exist.
- **Grocery List:** Add, edit, delete, search, filter by category, sort by name/quantity/price, mark purchased, update quantities, notes, units, categories, purchase priority.
- **Inventory:** Add/update/delete items, minimum-stock thresholds, low-stock and out-of-stock alerts, expiry-date tracking, stock adjustment, search and filtering.
- **Shopping List:** Create lists, add/remove products, update quantities, mark purchased, estimated cost from entered prices, actual spending from recorded purchases, completion percentage, delete/archive lists.
- **Expense Tracking:** Record, edit, delete expenses; category-wise and date filtering; total and monthly expenditure; expense history.
- **Reports & Analytics:** Recharts-based inventory distribution, category-wise spending, monthly expenditure, shopping-list completion, stock overview. Real CSV/JSON export of user data. Empty states when insufficient data.
- **Settings:** Profile, currency selection, theme toggle, data-storage status, export user data as JSON, clear all local data with explicit confirmation, logout.
- **Responsive UI:** Sidebar navigation, mobile navigation, functional modals/dropdowns/forms, loading indicators, success/error notifications, confirmation dialogs.

## Technology Stack

**Frontend:** React 18, Vite, Tailwind CSS, React Router DOM, Axios, Recharts, Lucide React, React Hook Form, Zod, React Hot Toast, @hookform/resolvers, Vite PWA plugin.

**Backend:** Node.js, Express.js, Mongoose, JWT (jsonwebtoken via server utils), bcryptjs, dotenv, CORS, Helmet, express-rate-limit, Multer, zod.

**Database:** MongoDB / Mongoose (configured via `server/.env`; falls back to local-first storage when unreachable).

**Testing:** Vitest, Supertest, React Testing Library, Playwright (E2E).

## Architecture

The application follows a client/server structure.

- `client/` — Vite-built React SPA consuming REST APIs through centralized service modules.
- `server/` — Express API with Mongoose models, route controllers, auth middleware, and centralized error handling.
- Data flow: UI pages call service modules → services call the Express API when the backend is available, otherwise they read/write `localStorage` through `localStorageService` → dashboard/charts compute values from the same stored records.

### Frontend Architecture

- `src/App.jsx` — React Router routes and route protection via `ProtectedRoute`.
- `src/context/AuthContext.jsx` — authentication state (user, token, login, register, logout, backend/local mode). Provides a safe default context value so `useAuth` never destructures `undefined`.
- `src/services/api.js` — Axios instance with auth-token interceptor and backend-availability probing (respects the MongoDB connection status reported by `/api/health`).
- `src/services/localStorageService.js` — centralized persistent storage adapter (groceries, shopping lists, expenses, categories, auth, theme). All localStorage access is centralized here; components never call `localStorage` directly.
- Feature services (`groceryService`, `shoppingService`, `expenseService`, `dashboardService`, `reportService`, `categoryService`, `inventoryService`, etc.) switch between API and local storage automatically.
- `src/pages/` — route components for every feature.
- `src/components/` — shared UI (tables, forms, charts, modals, confirm dialogs, empty/loading states).

### Backend Architecture

- `server.js` — Express app, JSON middleware, CORS, Helmet, rate limiting, health check (`/api/health`), route mounting, centralized error middleware. Starts even if MongoDB is unreachable and reports `database: disconnected`.
- `config/` — `env.js` (validated required variables), `db.js` (Mongoose connection lifecycle), `cors.js`.
- `models/` — Mongoose schemas: `User`, `GroceryItem`, `ShoppingList`, `Expense`, `Category`, `Household`, `Invitation`, `Notification`, `Recipe`, `StockHistory`.
- `controllers/` — request handlers for auth, users, grocery, inventory, shopping lists, dashboard, categories, reports, etc.
- `routes/` — Express routers mounted under `/api`.
- `middleware/` — `authMiddleware` (JWT verification), `errorMiddleware`, validation, upload, rate limiting.
- `validators/` — Zod schemas for auth, grocery, shopping, etc.

## API Routes (based on actual code)

| Route | Description |
|-------|-------------|
| `GET /api/health` | Server health; reports `database: connected` or `disconnected` |
| `POST /api/auth/register` | Register a new user |
| `POST /api/auth/login` | Log in; returns JWT |
| `POST /api/auth/logout` | Log out (auth required) |
| `GET /api/auth/me` | Current user profile (auth required) |
| `PUT /api/auth/change-password` | Change password (auth required) |
| `GET /api/grocery` | List grocery items (search, category, stock status, sort, paginate) |
| `GET/POST/PUT/DELETE /api/grocery/:id` | Grocery item CRUD |
| `POST /api/inventory/:id/increase` | Increase stock |
| `POST /api/inventory/:id/decrease` | Decrease stock |
| `PATCH /api/inventory/:id/quantity` | Adjust stock |
| `GET /api/inventory/summary` | Low-stock and expiry summary |
| `GET /api/shopping-lists` | List shopping lists |
| `POST /api/shopping-lists` | Create shopping list |
| `GET/PUT/DELETE /api/shopping-lists/:id` | Shopping list CRUD |
| `POST /api/shopping-lists/generate` | Generate list from low-stock items |
| `PATCH/DELETE /api/shopping-lists/:id/items/:itemId` | Update/delete list item |
| `GET /api/dashboard/summary` | Dashboard totals and charts |
| `GET /api/dashboard/charts` | Chart data |
| `GET /api/dashboard/recent-activity` | Recent activity |
| `GET /api/categories` | List categories |
| `POST /api/categories` | Create category |
| `PUT/DELETE /api/categories/:id` | Update/delete category |

Additional mounted route groups: `/api/users`, `/api/alerts`, `/api/recipes`, `/api/households`, `/api/notifications`, `/api/barcode`, `/api/receipts`, `/api/analytics`, `/api/reports`.

## Database Models (based on actual Mongoose schemas)

**User:** `name`, `email` (unique), `password`, `avatar`, `householdId`, `role` (owner/admin/member), `preferences` (currency, dateFormat, theme, notifications).

**GroceryItem:** `name`, `description`, `category`, `categoryId`, `quantity`, `unit`, `minStock`, `targetStock`, `purchasePrice`, `expiryDate`, `barcode`, `image`, `storageLocation`, `householdId`, `createdBy`, `updatedBy`.

**ShoppingList:** `name`, `householdId`, `createdBy`, `items[]` (name, category, quantity, unit, purchased, purchasedAt, estimatedPrice, source), `status` (active/completed/archived), `estimatedTotal`.

**Expense:** `householdId`, `itemId`, `amount`, `quantity`, `category`, `purchaseDate`, `createdBy`.

**Category:** `name`, `description`, `householdId`, `createdBy`.

Also present: `Household`, `Invitation`, `Notification`, `Recipe`, `StockHistory`.

## Authentication Workflow

1. User registers (name, email, password ≥ 6 chars, confirm password). Password is hashed with bcryptjs. A JWT is issued and stored client-side.
2. Login validates email/password against the stored record and issues a JWT.
3. The JWT is sent as a `Bearer` token on API requests via an Axios request interceptor.
4. `ProtectedRoute` redirects unauthenticated users to `/login`.
5. When the backend/MongoDB is unavailable, authentication falls back to a documented local-account mode using browser storage. Passwords in local mode are stored as entered (not hashed) — this is a known limitation of local-first mode, not production authentication.

## Inventory Workflow

1. User adds a grocery item with name, category, quantity, unit, min-stock threshold, price, expiry date, and notes.
2. The item is persisted (API or local storage).
3. Inventory status (healthy / low stock / out of stock) is computed from `quantity` vs `minStock`.
4. User can increase/decrease/adjust stock, edit, or delete items. Dashboard and alerts reflect current quantities.

## Grocery List Workflow

1. User creates a shopping list and adds products with quantity, unit, and estimated price.
2. Estimated cost is calculated from entered prices; it is never treated as actual spending.
3. Products can be marked as purchased; list completion percentage is displayed.
4. Lists can be deleted or archived.

## Expense Tracking Workflow

1. User records an expense with amount, category, date, and optional notes.
2. Totals (overall and monthly) are summed from actual expense records only.
3. Expenses can be edited or deleted; category-wise and date filtering are supported.

## Analytics Workflow

Charts (Recharts) and dashboard cards are computed from stored grocery, expense, and shopping-list records:
- Inventory by category (bar/pie charts)
- Monthly spending (line chart)
- Stock status (low vs healthy)
- Empty states are displayed when there is insufficient data.

## Local-First Storage Behavior

When the MongoDB connection cannot be established (`querySrv ECONNREFUSED` or similar), the client detects that the backend's `/api/health` reports `database: disconnected` and switches to local-first mode automatically:

- All CRUD data (groceries, inventory, shopping lists, expenses, categories) is persisted in `localStorage` under `sg_local_*` prefixed keys via `src/services/localStorageService.js`.
- Data survives browser refreshes and restarts.
- Local auth accounts are created for login/register in this mode.
- The connection/storage status is displayed in the Settings page and a status indicator in the navbar.

Limitations (documented honestly):
- Local-first data is stored only in the browser of the device where it was entered. It is **not** synchronized to MongoDB or any cloud service and is **not** shared across devices or browsers.
- Clearing browser site data will remove local records. Use "Export Data (JSON)" in Settings to back up your data.
- Local-mode passwords are stored as entered; this is intended for demonstration/local use only, not production authentication.
- Never overwrite local data when the database later becomes available.

## MongoDB Atlas Configuration

The backend is configured to connect to MongoDB Atlas via `MONGODB_URI` in `server/.env`. When the cluster is reachable, the app uses MongoDB persistence. When it is not (for example `querySrv ECONNREFUSED`), the app gracefully degrades to local-first mode.

1. Create a free cluster at https://www.mongodb.com/cloud/atlas.
2. Create database `smart_grocery_db` and a database user; add your IP to the network-access list.
3. Copy the connection string into `server/.env` as `MONGODB_URI`.
4. Set `JWT_SECRET` to a strong random value.

## Environment Variable Setup

Create `server/.env` (from `server/.env.example`) and `client/.env` (from `client/.env.example`) using placeholders. Never commit real secrets.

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

## Installation

1. Clone the repository.
2. Install dependencies: `npm install` (installs root and workspace dependencies).
3. Create `server/.env` and `client/.env` using the examples above.
4. Run the application: `npm run dev`.

## How to Run the Application

| Command | Behavior |
|---------|----------|
| `npm run dev` | Start server (port 5000) and client (port 5173) together |
| `npm run dev:server` | Start only the Express backend on port 5000 |
| `npm run dev:client` | Start only the Vite dev server on port 5173 |
| `npm run build` | Build the React client for production |
| `npm test` | Run server and client test suites |
| `npm run lint` | Lint client and server |

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Backend health endpoint: `GET http://localhost:5000/api/health`

## How to Build the Project

`npm run build` builds the client Vite app into `client/dist/`. The backend is a plain Node/Express app requiring no build step.

## How to Run Tests

`npm test` runs `npm --workspace=server run test && npm --workspace=client run test` (Vitest unit tests; Playwright E2E via `npm run test:e2e`).

## Screenshots

No screenshots are currently committed in this repository. The `docs/screenshots/` directory is reserved for demonstration screenshots and is empty. Add screenshots there as needed for the portfolio.

## Security Considerations

- Passwords are hashed with bcryptjs when using the backend; local-mode passwords are stored as entered (demonstration/local use only).
- JWT authentication with expiry; protected routes require a valid token.
- Authorization middleware enforces access on mutating routes.
- CORS is restricted to the configured `CLIENT_URL`; Helmet and express-rate-limit are applied.
- `.env` files containing secrets are listed in `.gitignore` and must never be committed.
- No plaintext secrets, tokens, or connection strings are stored in the repository.

## Known Limitations

- MongoDB Atlas connectivity is environment-dependent; when unreachable the app runs in local-first (browser-storage) mode only.
- Local-first data is device/browser-specific and not synchronized to the cloud.
- Local-mode authentication is not hashed production authentication.
- Image/file uploads are accepted in the UI but not persisted to cloud storage in local-first mode.
- No seeded or fabricated data is included; an empty account shows an empty state with an action to add the first item.

## Future Improvements

- Restore reliable MongoDB Atlas connectivity and cloud synchronization with explicit user consent.
- Hashed passwords and server-side sessions for local mode.
- Image uploads and persistent file storage.
- Barcode and receipt scanning integrations.
- Multi-user household sharing with role-based access.

## Project Author

Smart Grocery List & Inventory Manager — MERN Stack Portfolio Project

Repository: this project (Smart-Grocery-Inventory-Manager). Add your GitHub repository URL here when publishing.
