import api from "./api";

export default {
  list: (householdId, params = {}) => api.get("/grocery", { params: { householdId, ...params } }),
  get: (id, householdId) => api.get(`/grocery/${id}`, { params: { householdId } }),
  create: (data) => api.post("/grocery", data),
  update: (id, data) => api.put(`/grocery/${id}`, data),
  remove: (id, householdId) => api.delete(`/grocery/${id}`, { params: { householdId } }),
};
