import api from "./api";
import { localStorageService } from "./localStorageService";
import { isBackendAvailable } from "./api";

const useLocal = () => !isBackendAvailable();

export default {
  list: async (householdId) => {
    if (useLocal()) {
      const categories = localStorageService.getCategories();
      return { data: { data: categories } };
    }
    const res = await api.get("/categories", { params: { householdId } });
    return res;
  },
  create: async (data) => {
    if (useLocal()) {
      const newCategory = localStorageService.addCategory(data);
      return { data: { data: newCategory } };
    }
    const res = await api.post("/categories", data);
    return res;
  },
  update: async (id, data, householdId) => {
    if (useLocal()) {
      const updated = localStorageService.updateCategory(id, data);
      return { data: { data: updated } };
    }
    const res = await api.put(`/categories/${id}`, data, { params: { householdId } });
    return res;
  },
  remove: async (id, householdId) => {
    if (useLocal()) {
      localStorageService.deleteCategory(id);
      return { data: { data: null } };
    }
    const res = await api.delete(`/categories/${id}`, { params: { householdId } });
    return res;
  },
};
