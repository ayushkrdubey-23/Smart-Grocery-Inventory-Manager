import api from "./api";
import { localStorageService } from "./localStorageService";
import { isBackendAvailable } from "./api";

const useLocal = () => !isBackendAvailable();

export default {
  lookup: async (data) => {
    if (useLocal()) {
      const groceries = localStorageService.getGroceries();
      const item = groceries.find((g) => g.barcode === data.barcode);
      return { data: { data: item ? { source: "inventory", item } : { source: "manual", barcode: data.barcode, message: "No match found in local inventory. Enter product manually." } } };
    }
    const res = await api.post("/barcode/lookup", data);
    return res;
  },
  add: async (data) => {
    if (useLocal()) {
      const newItem = localStorageService.addGrocery(data);
      return { data: { data: newItem } };
    }
    const res = await api.post("/barcode/add", data);
    return res;
  },
};
