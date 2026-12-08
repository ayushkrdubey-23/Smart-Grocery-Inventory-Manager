/**
 * Local-first persistent storage service
 * Uses localStorage to persist data when backend/MongoDB is unavailable
 * All data is stored under prefixed keys to avoid collisions
 */

const STORAGE_PREFIX = "sg_local_";

const STORAGE_KEYS = {
  GROCERIES: `${STORAGE_PREFIX}groceries`,
  SHOPPING_LISTS: `${STORAGE_PREFIX}shopping_lists`,
  EXPENSES: `${STORAGE_PREFIX}expenses`,
  CATEGORIES: `${STORAGE_PREFIX}categories`,
  USERS: `${STORAGE_PREFIX}users`,
  AUTH_TOKEN: `${STORAGE_PREFIX}auth_token`,
  AUTH_USER: `${STORAGE_PREFIX}auth_user`,
  THEME: `${STORAGE_PREFIX}theme`,
};

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

const read = (key, defaultValue = null) => {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return defaultValue;
    return JSON.parse(raw);
  } catch (e) {
    console.error(`Failed to read ${key} from localStorage:`, e);
    return defaultValue;
  }
};

const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Failed to write ${key} to localStorage:`, e);
  }
};

export const localStorageService = {
  // Groceries
  getGroceries: () => read(STORAGE_KEYS.GROCERIES, []),
  saveGroceries: (groceries) => write(STORAGE_KEYS.GROCERIES, groceries),
  addGrocery: (grocery) => {
    const groceries = read(STORAGE_KEYS.GROCERIES, []);
    const newGrocery = { ...grocery, id: generateId(), createdAt: new Date().toISOString() };
    groceries.push(newGrocery);
    write(STORAGE_KEYS.GROCERIES, groceries);
    return newGrocery;
  },
  updateGrocery: (id, updates) => {
    const groceries = read(STORAGE_KEYS.GROCERIES, []);
    const index = groceries.findIndex((g) => g.id === id);
    if (index === -1) return null;
    groceries[index] = { ...groceries[index], ...updates, updatedAt: new Date().toISOString() };
    write(STORAGE_KEYS.GROCERIES, groceries);
    return groceries[index];
  },
  deleteGrocery: (id) => {
    const groceries = read(STORAGE_KEYS.GROCERIES, []);
    const filtered = groceries.filter((g) => g.id !== id);
    write(STORAGE_KEYS.GROCERIES, filtered);
    return true;
  },

  // Shopping Lists
  getShoppingLists: () => read(STORAGE_KEYS.SHOPPING_LISTS, []),
  saveShoppingLists: (lists) => write(STORAGE_KEYS.SHOPPING_LISTS, lists),
  addShoppingList: (list) => {
    const lists = read(STORAGE_KEYS.SHOPPING_LISTS, []);
    const newList = { ...list, id: generateId(), createdAt: new Date().toISOString(), items: list.items || [] };
    lists.push(newList);
    write(STORAGE_KEYS.SHOPPING_LISTS, lists);
    return newList;
  },
  updateShoppingList: (id, updates) => {
    const lists = read(STORAGE_KEYS.SHOPPING_LISTS, []);
    const index = lists.findIndex((l) => l.id === id);
    if (index === -1) return null;
    lists[index] = { ...lists[index], ...updates, updatedAt: new Date().toISOString() };
    write(STORAGE_KEYS.SHOPPING_LISTS, lists);
    return lists[index];
  },
  deleteShoppingList: (id) => {
    const lists = read(STORAGE_KEYS.SHOPPING_LISTS, []);
    const filtered = lists.filter((l) => l.id !== id);
    write(STORAGE_KEYS.SHOPPING_LISTS, filtered);
    return true;
  },
  updateShoppingListItem: (listId, itemId, updates) => {
    const lists = read(STORAGE_KEYS.SHOPPING_LISTS, []);
    const listIndex = lists.findIndex((l) => l.id === listId);
    if (listIndex === -1) return null;
    const itemIndex = lists[listIndex].items.findIndex((i) => i.id === itemId);
    if (itemIndex === -1) return null;
    lists[listIndex].items[itemIndex] = { ...lists[listIndex].items[itemIndex], ...updates };
    write(STORAGE_KEYS.SHOPPING_LISTS, lists);
    return lists[listIndex];
  },
  addShoppingListItem: (listId, item) => {
    const lists = read(STORAGE_KEYS.SHOPPING_LISTS, []);
    const listIndex = lists.findIndex((l) => l.id === listId);
    if (listIndex === -1) return null;
    const newItem = { ...item, id: generateId() };
    if (!lists[listIndex].items) lists[listIndex].items = [];
    lists[listIndex].items.push(newItem);
    write(STORAGE_KEYS.SHOPPING_LISTS, lists);
    return lists[listIndex];
  },
  deleteShoppingListItem: (listId, itemId) => {
    const lists = read(STORAGE_KEYS.SHOPPING_LISTS, []);
    const listIndex = lists.findIndex((l) => l.id === listId);
    if (listIndex === -1) return null;
    lists[listIndex].items = lists[listIndex].items.filter((i) => i.id !== itemId);
    write(STORAGE_KEYS.SHOPPING_LISTS, lists);
    return lists[listIndex];
  },

  // Expenses
  getExpenses: () => read(STORAGE_KEYS.EXPENSES, []),
  saveExpenses: (expenses) => write(STORAGE_KEYS.EXPENSES, expenses),
  addExpense: (expense) => {
    const expenses = read(STORAGE_KEYS.EXPENSES, []);
    const newExpense = { ...expense, id: generateId(), createdAt: new Date().toISOString() };
    expenses.push(newExpense);
    write(STORAGE_KEYS.EXPENSES, expenses);
    return newExpense;
  },
  updateExpense: (id, updates) => {
    const expenses = read(STORAGE_KEYS.EXPENSES, []);
    const index = expenses.findIndex((e) => e.id === id);
    if (index === -1) return null;
    expenses[index] = { ...expenses[index], ...updates, updatedAt: new Date().toISOString() };
    write(STORAGE_KEYS.EXPENSES, expenses);
    return expenses[index];
  },
  deleteExpense: (id) => {
    const expenses = read(STORAGE_KEYS.EXPENSES, []);
    const filtered = expenses.filter((e) => e.id !== id);
    write(STORAGE_KEYS.EXPENSES, filtered);
    return true;
  },

  // Categories
  getCategories: () => read(STORAGE_KEYS.CATEGORIES, []),
  saveCategories: (categories) => write(STORAGE_KEYS.CATEGORIES, categories),
  addCategory: (category) => {
    const categories = read(STORAGE_KEYS.CATEGORIES, []);
    const newCategory = { ...category, id: generateId(), createdAt: new Date().toISOString() };
    categories.push(newCategory);
    write(STORAGE_KEYS.CATEGORIES, categories);
    return newCategory;
  },
  updateCategory: (id, updates) => {
    const categories = read(STORAGE_KEYS.CATEGORIES, []);
    const index = categories.findIndex((c) => c.id === id);
    if (index === -1) return null;
    categories[index] = { ...categories[index], ...updates, updatedAt: new Date().toISOString() };
    write(STORAGE_KEYS.CATEGORIES, categories);
    return categories[index];
  },
  deleteCategory: (id) => {
    const categories = read(STORAGE_KEYS.CATEGORIES, []);
    const filtered = categories.filter((c) => c.id !== id);
    write(STORAGE_KEYS.CATEGORIES, filtered);
    return true;
  },

  // Auth
  getAuthToken: () => read(STORAGE_KEYS.AUTH_TOKEN),
  setAuthToken: (token) => write(STORAGE_KEYS.AUTH_TOKEN, token),
  removeAuthToken: () => localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN),
  getAuthUser: () => read(STORAGE_KEYS.AUTH_USER),
  setAuthUser: (user) => write(STORAGE_KEYS.AUTH_USER, user),
  removeAuthUser: () => localStorage.removeItem(STORAGE_KEYS.AUTH_USER),

  // Theme
  getTheme: () => read(STORAGE_KEYS.THEME, "light"),
  setTheme: (theme) => write(STORAGE_KEYS.THEME, theme),

  // Clear all data
  clearAll: () => {
    Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
  },

  // Check if local storage is available
  isAvailable: () => {
    try {
      const testKey = "__sg_test__";
      localStorage.setItem(testKey, "test");
      localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      return false;
    }
  },
};
