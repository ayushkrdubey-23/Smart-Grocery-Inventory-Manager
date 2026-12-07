import api from "./api";

export default {
  list: (householdId, params = {}) => api.get("/shopping-lists", { params: { householdId, ...params } }),
  get: (id, householdId) => api.get(`/shopping-lists/${id}`, { params: { householdId } }),
  create: (data) => api.post("/shopping-lists", data),
  update: (id, data, householdId) => api.put(`/shopping-lists/${id}`, data, { params: { householdId } }),
  remove: (id, householdId) => api.delete(`/shopping-lists/${id}`, { params: { householdId } }),
  generate: (householdId) => api.post("/shopping-lists/generate", {}, { params: { householdId } }),
  patchItem: (listId, itemId, data, householdId) => api.patch(`/shopping-lists/${listId}/items/${itemId}`, data, { params: { householdId } }),
  deleteItem: (listId, itemId, householdId) => api.delete(`/shopping-lists/${listId}/items/${itemId}`, { params: { householdId } }),
};
