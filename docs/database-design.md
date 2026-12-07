# Database Design

Database: `smart_grocery_db` (MongoDB Atlas)

## Models

**User** — name, email (unique, indexed), password (hashed), avatar, householdId, role (owner/admin/member), preferences, timestamps.

**Household** — name, owner (ref User), members (refs), roles map, timestamps. Indexes: owner, members.

**GroceryItem** — name, description, category, categoryId, quantity, unit, minStock, targetStock, purchasePrice, expiryDate, barcode (unique sparse index), image, storageLocation, householdId (indexed), createdBy, updatedBy. Indexes: householdId+name, householdId+expiryDate, barcode, householdId+category.

**Category** — name, description, householdId (indexed), createdBy. Unique index: householdId+name.

**ShoppingList** — name, householdId (indexed), createdBy, items (embedded), status, estimatedTotal, timestamps. Indexes: householdId+status, householdId+createdAt.

**StockHistory** — itemId, householdId, changeType, previousQuantity, newQuantity, changeAmount, reason, updatedBy, timestamps. Indexes: itemId+createdAt, householdId+createdAt.

**Notification** — userId, householdId, itemId, type, title, message, isRead, timestamps. Indexes: userId+isRead, householdId+createdAt.

**Recipe** — name, description, ingredients (embedded), instructions, createdBy, householdId, timestamps. Indexes: householdId, householdId+name.

**Invitation** — householdId, invitedEmail, tokenHash (unique), role, status, expiresAt, createdBy, timestamps. Indexes: householdId+status, tokenHash.

**Expense** — householdId, itemId, amount, quantity, category, purchaseDate, createdBy, timestamps. Indexes: householdId+purchaseDate, householdId+category.

## Relationships

- User → Household (via householdId, role)
- Household → members (array of User refs)
- GroceryItem → Household, Category, User (createdBy)
- ShoppingList → Household, User
- StockHistory → GroceryItem, Household, User
- Notification → User, Household, GroceryItem
- Recipe → Household, User
- Invitation → Household, User
- Expense → Household, GroceryItem, User

## Indexes

Email, household membership, grocery household+name, grocery expiry date, grocery barcode, shopping-list household+status, stock-history item+date, notification user+read status. Compound indexes where appropriate.
