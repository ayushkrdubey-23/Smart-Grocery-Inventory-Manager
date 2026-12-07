const CONVERSIONS = {
  kg: { g: 1000 },
  g: { kg: 0.001 },
  l: { ml: 1000 },
  ml: { l: 0.001 },
};

export function convertUnit(value, from, to) {
  if (from === to) return value;
  if (CONVERSIONS[from] && CONVERSIONS[from][to] !== undefined) {
    return value * CONVERSIONS[from][to];
  }
  return null;
}

export function unitsCompatible(a, b) {
  const groups = [["kg", "g"], ["l", "ml"]];
  return groups.some((g) => g.includes(a) && g.includes(b));
}
