import api from "./api";

export default {
  inventory: (householdId) => api.get("/reports/inventory", { params: { householdId } }),
  expenses: (householdId) => api.get("/reports/expenses", { params: { householdId } }),
  expiry: (householdId) => api.get("/reports/expiry", { params: { householdId } }),
  shopping: (householdId) => api.get("/reports/shopping", { params: { householdId } }),
};
