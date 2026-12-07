# Architecture

## Overview

Smart Grocery List & Inventory Manager is a MERN stack full-stack application with a React frontend (Vite) and an Express backend (Node.js) connected to MongoDB Atlas.

## Layers

### Client (React + Vite)
- `src/pages` — page components for each route
- `src/components` — reusable UI components (common, layout, dashboard, inventory, shopping, alerts, recipes, household, charts)
- `src/services` — Axios-based API service modules
- `src/context` — AuthContext, ThemeContext, HouseholdContext
- `src/hooks` — useAuth, useInventory, useNotifications, useOnlineStatus
- `src/utils` — formatCurrency, formatDate, validation, unitConversion
- `src/offline` — offlineQueue, syncService for PWA sync

### Server (Express + Mongoose)
- `server.js` — app entry, middleware, routes, health check
- `config/` — env, db (MongoDB connection), cors
- `models/` — Mongoose schemas (User, Household, GroceryItem, Category, ShoppingList, StockHistory, Notification, Recipe, Invitation, Expense)
- `routes/` — REST API route definitions
- `controllers/` — route handlers
- `services/` — business logic (inventory, alerts, shopping, dashboard, recipes, households, barcode, receipt OCR, notifications)
- `middleware/` — auth, error handling, validation, upload, rate limit, household
- `validators/` — Zod schemas
- `utils/` — asyncHandler, ApiError, ApiResponse, generateToken, dateHelpers, unitHelpers, logger
- `seeders/` — development seeder
- `tests/` — Vitest + Supertest integration tests

## Data Flow

Client → Axios (with JWT) → Express route → Controller → Service → Mongoose model → MongoDB Atlas

## Security

- JWT in Authorization header (Bearer)
- bcrypt password hashing
- Household-scoped queries prevent IDOR
- Role-based authorization (owner/admin/member)
- Rate limiting, Helmet, CORS
- File upload restrictions

## PWA

VitePWA plugin with service worker, manifest, and offline fallback. Offline changes queued in IndexedDB/localStorage and synced on reconnect.
