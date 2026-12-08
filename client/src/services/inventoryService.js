import api from "./api";
import { localStorageService } from "./localStorageService";
import { isBackendAvailable } from "./api";

const useLocal = () => !isBackendAvailable();

export default {
  increase: async (id, data, householdId) => {
    if (useLocal()) {
      const groceries = localStorageService.getGroceries();
      const item = groceries.find((g) => g.id === id);
      if (!item) throw new Error("Not found");
      item.quantity = (item.quantity || 0) + (data.quantity || 1);
      localStorageService.saveGroceries(groceries);
      return { data: { data: item } };
    }
    const res = await api.post(`/inventory/${id}/increase`, data, { params: { householdId } });
    return res;
  },
  decrease: async (id, data, householdId) => {
    if (useLocal()) {
      const groceries = localStorageService.getGroceries();
      const item = groceries.find((g) => g.id === id);
      if (!item) throw new Error("Not found");
      item.quantity = Math.max(0, (item.quantity || 0) - (data.quantity || 1));
      localStorageService.saveGroceries(groceries);
      return { data: { data: item } };
    }
    const res = await api.post(`/inventory/${id}/decrease`, data, { params: { householdId } });
    return res;
  },
  adjust: async (id, data, householdId) => {
    if (useLocal()) {
      const groceries = localStorageService.getGroceries();
      const item = groceries.find((g) => g.id === id);
      if (!item) throw new Error("Not found");
      item.quantity = data.quantity;
      localStorageService.saveGroceries(groceries);
      return { data: { data: item } };
    }
    const res = await api.patch(`/inventory/${id}/quantity`, data, { params: { householdId } });
    return res;
  },
  history: async (id, householdId) => {
    if (useLocal()) {
      return { data: { data: [] } };
    }
    const res = await api.get(`/inventory/${id}/history`, { params: { householdId } });
    return res;
  },
  summary: async (householdId) => {
    if (useLocal()) {
      const groceries = localStorageService.getGroceries();
      const lowStock = groceries.filter((g) => g.quantity <= g.minStock);
      const now = new Date();
      const expiry = groceries.filter((g) => {
        if (!g.expiryDate) return false;
        return new Date(g.expiryDate) < now;
      });
      return { data: { data: { lowStock, expiry } } };
    }
    const res = await api.get("/inventory/summary", { params: { householdId } });
    return res;
  },
};
