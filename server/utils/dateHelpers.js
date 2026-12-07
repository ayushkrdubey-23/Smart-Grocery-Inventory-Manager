export function startOfDay(date = new Date()) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function endOfDay(date = new Date()) {
  const d = new Date(date);
  d.setHours(23, 59, 59, 999);
  return d;
}

export function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function isSameDay(a, b) {
  return a.toDateString() === b.toDateString();
}

export function formatDateISO(date) {
  return new Date(date).toISOString();
}

export function daysBetween(from, to) {
  const diff = new Date(to) - new Date(from);
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function getExpiryStatus(expiryDate) {
  const now = startOfDay();
  const expiry = startOfDay(new Date(expiryDate));

  if (expiry < now) return "expired";
  if (isSameDay(expiry, now)) return "expires-today";
  const days = daysBetween(now, expiry);
  if (days <= 3) return "expires-within-3-days";
  if (days <= 7) return "expires-within-7-days";
  if (days <= 30) return "expires-within-30-days";
  return "safe";
}
