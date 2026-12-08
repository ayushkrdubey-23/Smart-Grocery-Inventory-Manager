import api from "./api";
import { localStorageService } from "./localStorageService";
import { isBackendAvailable } from "./api";

const useLocal = () => !isBackendAvailable();

export default {
  lowStock: async (householdId) => {
    if (useLocal()) {
      const groceries = localStorageService.getGroceries();
      const lowStock = groceries.filter((g) => g.quantity <= g.minStock);
      return { data: { data: lowStock } };
    }
    const res = await api.get("/alerts/low-stock", { params: { householdId } });
    return res;
  },
  expiry: async (householdId) => {
    if (useLocal()) {
      const groceries = localStorageService.getGroceries();
      const now = new Date();
      const itemsWithStatus = groceries.map((item) => {
        if (!item.expiryDate) return { ...item, expiryStatus: "safe" };
        const expiry = new Date(item.expiryDate);
        expiry.setHours(0, 0, 0, 0);
        today = new Date();
        today.setHours(0, 0, 0, 0);
        const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
        let status = "safe";
        if (diffDays < 0) status = "expired";
        else if (diffDays === 0) status = "expires-today";
        else if (diffDays <= 3) status = "expires-within-3-days";
        else if (diffDays <= 7) status = "expires-within-7-days";
        else if (diffDays <= 30) status = "expires-within-30-days";
        return { ...item, expiryStatus: status };
      });
      return { data: { data: itemsWithStatus } };
    }
    const res = await api.get("/alerts/expiry", { params: { householdId } });
    return res;
  },
  all: async (householdId) => {
    if (useLocal()) {
      const groceries = localStorageService.getGroceries();
      const lowStock = groceries.filter((g) => g.quantity <= g.minStock);
      return { data: { data: { lowStock, expiry: groceries } } };
    }
    const res = await api.get("/alerts/all", { params: { householdId } });
    return res;
  },
};
