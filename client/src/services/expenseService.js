import api from "./api";
import { localStorageService } from "./localStorageService";
import { isBackendAvailable } from "./api";

const useLocal = () => !isBackendAvailable();

export default {
  list: async (householdId, params = {}) => {
    if (useLocal()) {
      const expenses = localStorageService.getExpenses();
      return { data: { data: expenses, total: expenses.length } };
    }
    const res = await api.get("/expenses", { params: { householdId, ...params } });
    return res;
  },
  get: async (id, householdId) => {
    if (useLocal()) {
      const expenses = localStorageService.getExpenses();
      const expense = expenses.find((e) => e.id === id);
      if (!expense) throw new Error("Not found");
      return { data: { data: expense } };
    }
    const res = await api.get(`/expenses/${id}`, { params: { householdId } });
    return res;
  },
  create: async (data) => {
    if (useLocal()) {
      const newExpense = localStorageService.addExpense(data);
      return { data: { data: newExpense } };
    }
    const res = await api.post("/expenses", data);
    return res;
  },
  update: async (id, data, householdId) => {
    if (useLocal()) {
      const updated = localStorageService.updateExpense(id, data);
      return { data: { data: updated } };
    }
    const res = await api.put(`/expenses/${id}`, data, { params: { householdId } });
    return res;
  },
  remove: async (id, householdId) => {
    if (useLocal()) {
      localStorageService.deleteExpense(id);
      return { data: { data: null } };
    }
    const res = await api.delete(`/expenses/${id}`, { params: { householdId } });
    return res;
  },
};
