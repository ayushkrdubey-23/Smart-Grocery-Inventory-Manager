const STORAGE_KEY = "sg_offline_queue";

export function getQueue() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

export function enqueue(request) {
  const queue = getQueue();
  const item = { id: Date.now() + Math.random(), timestamp: new Date().toISOString(), ...request };
  queue.push(item);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(queue));
  return item;
}

export function remove(id) {
  const queue = getQueue().filter((i) => i.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(queue));
}
