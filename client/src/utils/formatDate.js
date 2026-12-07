export function formatDate(date, options = {}) {
  if (!date) return "-";
  const d = new Date(date);
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric", ...options });
}

export function isExpired(expiryDate) {
  if (!expiryDate) return false;
  return new Date(expiryDate) < new Date();
}

export default formatDate;
