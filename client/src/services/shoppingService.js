import api from "./api";
import { localStorageService } from "./localStorageService";
import { isBackendAvailable } from "./api";

const useLocal = () => !isBackendAvailable();

export default {
  list: async (householdId, params = {}) => {
    if (useLocal()) {
      const lists = localStorageService.getShoppingLists();
      return { data: { data: lists } };
    }
    const res = await api.get("/shopping-lists", { params: { householdId, ...params } });
    return res;
  },
  get: async (id, householdId) => {
    if (useLocal()) {
      const lists = localStorageService.getShoppingLists();
      const list = lists.find((l) => l.id === id);
      if (!list) throw new Error("Not found");
      return { data: { data: list } };
    }
    const res = await api.get(`/shopping-lists/${id}`, { params: { householdId } });
    return res;
  },
  create: async (data) => {
    if (useLocal()) {
      const newList = localStorageService.addShoppingList(data);
      return { data: { data: newList } };
    }
    const res = await api.post("/shopping-lists", data);
    return res;
  },
  update: async (id, data, householdId) => {
    if (useLocal()) {
      const updated = localStorageService.updateShoppingList(id, data);
      return { data: { data: updated } };
    }
    const res = await api.put(`/shopping-lists/${id}`, data, { params: { householdId } });
    return res;
  },
  remove: async (id, householdId) => {
    if (useLocal()) {
      localStorageService.deleteShoppingList(id);
      return { data: { data: null } };
    }
    const res = await api.delete(`/shopping-lists/${id}`, { params: { householdId } });
    return res;
  },
  generate: async (householdId) => {
    if (useLocal()) {
      const groceries = localStorageService.getGroceries();
      const lowStock = groceries.filter((g) => g.quantity <= g.minStock);
      const items = lowStock.map((g) => ({
        name: g.name,
        category: g.category,
        quantity: Math.max(0, (g.targetStock || g.minStock * 2) - g.quantity),
        unit: g.unit,
        source: "low-stock",
        estimatedPrice: g.purchasePrice || 0,
      }));
      const newList = localStorageService.addShoppingList({
        name: "Smart Restock",
        items,
        status: "active",
        estimatedTotal: 0,
      });
      return { data: { data: newList } };
    }
    const res = await api.post("/shopping-lists/generate", {}, { params: { householdId } });
    return res;
  },
  patchItem: async (listId, itemId, data, householdId) => {
    if (useLocal()) {
      const updated = localStorageService.updateShoppingListItem(listId, itemId, data);
      return { data: { data: updated } };
    }
    const res = await api.patch(`/shopping-lists/${listId}/items/${itemId}`, data, { params: { householdId } });
    return res;
  },
  deleteItem: async (listId, itemId, householdId) => {
    if (useLocal()) {
      const updated = localStorageService.deleteShoppingListItem(listId, itemId);
      return { data: { data: updated } };
    }
    const res = await api.delete(`/shopping-lists/${listId}/items/${itemId}`, { params: { householdId } });
    return res;
  },
};
