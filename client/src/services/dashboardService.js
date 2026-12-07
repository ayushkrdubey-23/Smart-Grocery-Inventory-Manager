import api from "./api";

export default {
  summary: (householdId) => api.get("/dashboard/summary", { params: { householdId } }),
  charts: (householdId) => api.get("/dashboard/charts", { params: { householdId } }),
  recentActivity: (householdId) => api.get("/dashboard/recent-activity", { params: { householdId } }),
};
