import api from "./api";
import { localStorageService } from "./localStorageService";
import { isBackendAvailable } from "./api";

const useLocal = () => !isBackendAvailable();

export default {
  list: async (householdId, params = {}) => {
    if (useLocal()) {
      const groceries = localStorageService.getGroceries();
      return { data: { data: { items: groceries, total: groceries.length, page: 1, limit: 50, pages: 1 } } };
    }
    const res = await api.get("/grocery", { params: { householdId, ...params } });
    return res;
  },
  get: async (id, householdId) => {
    if (useLocal()) {
      const groceries = localStorageService.getGroceries();
      const item = groceries.find((g) => g.id === id);
      if (!item) throw new Error("Not found");
      return { data: { data: item } };
    }
    const res = await api.get(`/grocery/${id}`, { params: { householdId } });
    return res;
  },
  create: async (data) => {
    if (useLocal()) {
      const newItem = localStorageService.addGrocery(data);
      return { data: { data: newItem } };
    }
    const res = await api.post("/grocery", data);
    return res;
  },
  update: async (id, data) => {
    if (useLocal()) {
      const updated = localStorageService.updateGrocery(id, data);
      return { data: { data: updated } };
    }
    const res = await api.put(`/grocery/${id}`, data);
    return res;
  },
  remove: async (id, householdId) => {
    if (useLocal()) {
      localStorageService.deleteGrocery(id);
      return { data: { data: null } };
    }
    const res = await api.delete(`/grocery/${id}`, { params: { householdId } });
    return res;
  },
};
