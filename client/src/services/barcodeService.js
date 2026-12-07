import api from "./api";

export default {
  lookup: (data) => api.post("/barcode/lookup", data),
  add: (data) => api.post("/barcode/add", data),
};
