import api from "./api";
import { localStorageService } from "./localStorageService";
import { isBackendAvailable } from "./api";

const useLocal = () => !isBackendAvailable();

export default {
  inventory: async (householdId) => {
    if (useLocal()) {
      const groceries = localStorageService.getGroceries();
      return { data: { data: groceries } };
    }
    const res = await api.get("/reports/inventory", { params: { householdId } });
    return res;
  },
  expenses: async (householdId) => {
    if (useLocal()) {
      const expenses = localStorageService.getExpenses();
      return { data: { data: expenses } };
    }
    const res = await api.get("/reports/expenses", { params: { householdId } });
    return res;
  },
  expiry: async (householdId) => {
    if (useLocal()) {
      const groceries = localStorageService.getGroceries();
      const items = groceries.filter((g) => g.expiryDate);
      return { data: { data: items } };
    }
    const res = await api.get("/reports/expiry", { params: { householdId } });
    return res;
  },
  shopping: async (householdId) => {
    if (useLocal()) {
      const lists = localStorageService.getShoppingLists();
      return { data: { data: lists } };
    }
    const res = await api.get("/reports/shopping", { params: { householdId } });
    return res;
  },
};
