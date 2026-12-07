import api from "./api";

export default {
  list: (householdId) => api.get("/categories", { params: { householdId } }),
  create: (data) => api.post("/categories", data),
  update: (id, data, householdId) => api.put(`/categories/${id}`, data, { params: { householdId } }),
  remove: (id, householdId) => api.delete(`/categories/${id}`, { params: { householdId } }),
};
