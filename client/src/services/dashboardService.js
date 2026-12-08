import api from "./api";
import { localStorageService } from "./localStorageService";
import { isBackendAvailable } from "./api";

const useLocal = () => !isBackendAvailable();

export default {
  summary: async (householdId) => {
    if (useLocal()) {
      const groceries = localStorageService.getGroceries();
      const expenses = localStorageService.getExpenses();
      const shoppingLists = localStorageService.getShoppingLists();

      const totalProducts = groceries.length;
      const totalAvailableQuantity = groceries.reduce((sum, g) => sum + (g.quantity || 0), 0);
      const lowStockCount = groceries.filter((g) => g.quantity <= g.minStock).length;
      const expiringSoonCount = groceries.filter((g) => {
        if (!g.expiryDate) return false;
        const expiry = new Date(g.expiryDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
        return diffDays >= 0 && diffDays <= 30;
      }).length;
      const monthlyExpenses = expenses
        .filter((e) => {
          const d = new Date(e.purchaseDate);
          const now = new Date();
          return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
        })
        .reduce((sum, e) => sum + (e.amount || 0), 0);
      const shoppingListPendingCount = shoppingLists.filter((l) => l.status === "active").length;

      // Inventory by category
      const byCategory = groceries.reduce((acc, g) => {
        if (!acc[g.category]) acc[g.category] = { count: 0, value: 0 };
        acc[g.category].count += 1;
        acc[g.category].value += (g.quantity || 0) * (g.purchasePrice || 0);
        return acc;
      }, {});

      const byCategoryArray = Object.entries(byCategory).map(([category, data]) => ({
        category,
        count: data.count,
        value: data.value,
      }));

      return {
        data: {
          data: {
            totalProducts,
            totalAvailableQuantity,
            totalInventoryValue: groceries.reduce((sum, g) => sum + (g.quantity || 0) * (g.purchasePrice || 0), 0),
            lowStockCount,
            expiringSoonCount,
            expiredCount: groceries.filter((g) => {
              if (!g.expiryDate) return false;
              return new Date(g.expiryDate) < new Date();
            }).length,
            shoppingListPendingCount,
            monthlyExpenses,
            byCategory: byCategoryArray,
            monthly: [{ month: new Date().toLocaleString("default", { month: "short" }), spending: monthlyExpenses }],
            stockStatus: { low: lowStockCount, healthy: totalProducts - lowStockCount },
            recentActivity: [],
          },
        },
      };
    }
    const res = await api.get("/dashboard/summary", { params: { householdId } });
    return res;
  },
  charts: async (householdId) => {
    if (useLocal()) {
      const groceries = localStorageService.getGroceries();
      const byCategory = groceries.reduce((acc, g) => {
        if (!acc[g.category]) acc[g.category] = 0;
        acc[g.category] += 1;
        return acc;
      }, {});
      const byCategoryArray = Object.entries(byCategory).map(([category, count]) => ({ category, count }));
      const stockStatus = { low: groceries.filter((g) => g.quantity <= g.minStock).length, healthy: groceries.filter((g) => g.quantity > g.minStock).length };
      return { data: { data: { byCategory: byCategoryArray, stockStatus } } };
    }
    const res = await api.get("/dashboard/charts", { params: { householdId } });
    return res;
  },
  recentActivity: async (householdId) => {
    if (useLocal()) {
      return { data: { data: [] } };
    }
    const res = await api.get("/dashboard/recent-activity", { params: { householdId } });
    return res;
  },
};
