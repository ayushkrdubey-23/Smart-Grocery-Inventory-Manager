import api from "./api";
import { localStorageService } from "./localStorageService";
import { isBackendAvailable } from "./api";

const useLocal = () => !isBackendAvailable();

export default {
  list: async (householdId) => {
    if (useLocal()) {
      return { data: { data: [] } };
    }
    const res = await api.get("/recipes", { params: { householdId } });
    return res;
  },
  create: async (data) => {
    if (useLocal()) {
      return { data: { data: data } };
    }
    const res = await api.post("/recipes", data);
    return res;
  },
  get: async (id, householdId) => {
    if (useLocal()) {
      return { data: { data: null } };
    }
    const res = await api.get(`/recipes/${id}`, { params: { householdId } });
    return res;
  },
  update: async (id, data, householdId) => {
    if (useLocal()) {
      return { data: { data: data } };
    }
    const res = await api.put(`/recipes/${id}`, data, { params: { householdId } });
    return res;
  },
  remove: async (id, householdId) => {
    if (useLocal()) return { data: { data: null } };
    const res = await api.delete(`/recipes/${id}`, { params: { householdId } });
    return res;
  },
  generateShoppingList: async (id, householdId) => {
    if (useLocal()) {
      return { data: { data: null } };
    }
    const res = await api.post(`/recipes/${id}/generate-shopping-list`, {}, { params: { householdId } });
    return res;
  },
};
