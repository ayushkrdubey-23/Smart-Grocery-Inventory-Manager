import path from "path";
import fs from "fs/promises";

export async function saveReceiptFile(file) {
  const uploadDir = "server/uploads/receipts";
  await fs.mkdir(uploadDir, { recursive: true });
  const filename = Date.now() + "-" + file.originalname.replace(/\s+/g, "_");
  const dest = path.join(uploadDir, filename);
  await fs.writeFile(dest, file.buffer);
  return { path: dest, filename };
}

export function parseReceiptText(text) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const products = [];
  const priceRegex = /(\d+(?:\.\d{1,2})?)\s*(?:USD|\$|rs|inr)?/i;
  for (const line of lines) {
    const match = line.match(priceRegex);
    if (match) {
      products.push({ name: line.replace(match[0], "").trim() || line, price: parseFloat(match[1]), quantity: 1 });
    }
  }
  return { products, rawText: text };
}

export function verifyExtraction(products) {
  return products.map((p) => ({ ...p, verified: false }));
}

export default {
  saveReceiptFile,
  parseReceiptText,
  verifyExtraction,
};
