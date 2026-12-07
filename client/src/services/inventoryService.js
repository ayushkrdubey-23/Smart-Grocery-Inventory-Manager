import api from "./api";

export default {
  increase: (id, data, householdId) => api.post(`/inventory/${id}/increase`, data, { params: { householdId } }),
  decrease: (id, data, householdId) => api.post(`/inventory/${id}/decrease`, data, { params: { householdId } }),
  adjust: (id, data, householdId) => api.patch(`/inventory/${id}/quantity`, data, { params: { householdId } }),
  history: (id, householdId) => api.get(`/inventory/${id}/history`, { params: { householdId } }),
  summary: (householdId) => api.get("/inventory/summary", { params: { householdId } }),
};
