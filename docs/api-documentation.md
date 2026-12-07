# API Documentation

Base URL: `http://localhost:5000/api`

All mutating endpoints require a `Bearer <JWT>` Authorization header. Responses use the format `{ success, statusCode, message, data, timestamp }`.

## Auth
- `POST /auth/register` — name, email, password
- `POST /auth/login` — email, password → returns token
- `POST /auth/logout`
- `GET /auth/me` — current user
- `PUT /auth/change-password` — currentPassword, newPassword

## Users
- `GET /users/profile`
- `PUT /users/profile`

## Grocery
- `GET /grocery` — query: householdId, search, category, stockStatus, sort, order, page, limit
- `GET /grocery/:id` — query: householdId
- `POST /grocery` — grocery fields + householdId
- `PUT /grocery/:id`
- `DELETE /grocery/:id` — query: householdId

## Inventory
- `POST /inventory/:id/increase` — body: { quantity, reason }, query: householdId
- `POST /inventory/:id/decrease`
- `PATCH /inventory/:id/quantity` — body: { quantity, reason }
- `GET /inventory/:id/history` — query: householdId
- `GET /inventory/summary` — query: householdId

## Alerts
- `GET /alerts/low-stock` — query: householdId
- `GET /alerts/expiry` — query: householdId
- `GET /alerts/all` — query: householdId

## Dashboard
- `GET /dashboard/summary`
- `GET /dashboard/charts`
- `GET /dashboard/recent-activity`
- query: householdId

## Shopping Lists
- `GET /shopping-lists` — query: householdId, status
- `GET /shopping-lists/:id` — query: householdId
- `POST /shopping-lists` — body: { name, items, householdId }
- `PUT /shopping-lists/:id` — query: householdId
- `DELETE /shopping-lists/:id` — query: householdId
- `POST /shopping-lists/generate` — query: householdId
- `PATCH /shopping-lists/:id/items/:itemId` — body: { purchased }, query: householdId
- `DELETE /shopping-lists/:id/items/:itemId` — query: householdId

## Categories
- `GET /categories` — query: householdId
- `POST /categories` — body: { name, description, householdId }
- `PUT /categories/:id` — query: householdId
- `DELETE /categories/:id` — query: householdId

## Recipes
- `GET /recipes` — query: householdId
- `POST /recipes`
- `GET /recipes/:id` — query: householdId
- `PUT /recipes/:id` — query: householdId
- `DELETE /recipes/:id` — query: householdId
- `POST /recipes/:id/generate-shopping-list` — query: householdId

## Households
- `POST /households` — body: { name }
- `GET /households` — query: householdId
- `GET /households/:id` — query: householdId
- `GET /households/:id/members` — query: householdId
- `POST /households/:id/invitations` — body: { invitedEmail, role }
- `POST /households/invitations/accept` — body: { token }
- `DELETE /households/:id/members/:userId` — query: householdId

## Notifications
- `GET /notifications` — query: userId, householdId, unreadOnly
- `PATCH /notifications/:id/read`
- `PATCH /notifications/read-all`
- `DELETE /notifications/:id`

## Barcode
- `POST /barcode/lookup` — body: { barcode }
- `POST /barcode/add` — body: product fields

## Receipts
- `POST /receipts/scan` — multipart: receipt file
- `POST /receipts/confirm` — body: { products }

## Reports / Analytics
- `GET /reports/inventory`, `/reports/expenses`, `/reports/expiry`, `/reports/shopping` — query: householdId

## Health
- `GET /api/health`

## Error Format

```json
{ "success": false, "statusCode": 400, "message": "...", "errors": [...], "timestamp": "..." }
```
