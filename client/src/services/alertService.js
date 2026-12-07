import api from "./api";

export default {
  lowStock: (householdId) => api.get("/alerts/low-stock", { params: { householdId } }),
  expiry: (householdId) => api.get("/alerts/expiry", { params: { householdId } }),
  all: (householdId) => api.get("/alerts/all", { params: { householdId } }),
};
