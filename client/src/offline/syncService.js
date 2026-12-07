import api from "../services/api";
import { enqueue, getQueue, remove } from "./offlineQueue";

export async function syncQueue() {
  const queue = getQueue();
  for (const item of queue) {
    try {
      await api[item.method](item.url, item.data);
      remove(item.id);
    } catch (err) {
      console.error("Sync failed for", item.id, err.message);
    }
  }
}
