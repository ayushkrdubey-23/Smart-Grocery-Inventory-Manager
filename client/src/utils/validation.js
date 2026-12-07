export function validateGrocery(data) {
  const errors = {};
  if (!data.name?.trim()) errors.name = "Product name is required";
  if (!data.category?.trim()) errors.category = "Category is required";
  if (data.quantity == null || Number(data.quantity) < 0) errors.quantity = "Quantity must be 0 or more";
  if (!data.unit?.trim()) errors.unit = "Unit is required";
  if (data.minStock == null || Number(data.minStock) < 0) errors.minStock = "Min stock must be 0 or more";
  if (data.purchasePrice != null && Number(data.purchasePrice) < 0) errors.purchasePrice = "Price must be positive";
  if (data.expiryDate && new Date(data.expiryDate) < new Date()) errors.expiryDate = "Expiry date cannot be in the past";
  return errors;
}

export function validateLogin(data) {
  const errors = {};
  if (!data.email) errors.email = "Email required";
  if (!data.password) errors.password = "Password required";
  return errors;
}

export function validateRegister(data) {
  const errors = {};
  if (!data.name?.trim()) errors.name = "Name required";
  if (!data.email) errors.email = "Email required";
  if (!data.password || data.password.length < 6) errors.password = "Password must be 6+ chars";
  if (data.password !== data.confirmPassword) errors.confirmPassword = "Passwords do not match";
  return errors;
}
