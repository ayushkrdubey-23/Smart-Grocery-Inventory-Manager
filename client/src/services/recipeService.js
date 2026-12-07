import api from "./api";

export default {
  list: (householdId) => api.get("/recipes", { params: { householdId } }),
  create: (data) => api.post("/recipes", data),
  get: (id, householdId) => api.get(`/recipes/${id}`, { params: { householdId } }),
  update: (id, data, householdId) => api.put(`/recipes/${id}`, data, { params: { householdId } }),
  remove: (id, householdId) => api.delete(`/recipes/${id}`, { params: { householdId } }),
  generateShoppingList: (id, householdId) => api.post(`/recipes/${id}/generate-shopping-list`, {}, { params: { householdId } }),
};
