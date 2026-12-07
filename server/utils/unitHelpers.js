export const VALID_UNITS = [
  "pieces",
  "kg",
  "g",
  "l",
  "ml",
  "pack",
  "bottle",
  "can",
  "box",
  "bag",
  "dozen",
  "liter",
  "milliliter",
  "kilogram",
  "gram",
  "pound",
  "ounce",
];

export function isValidUnit(unit) {
  return VALID_UNITS.includes(unit);
}

export function normalizeUnit(unit) {
  const map = {
    liter: "l",
    milliliter: "ml",
    kilogram: "kg",
    gram: "g",
  };
  return map[unit] || unit;
}
