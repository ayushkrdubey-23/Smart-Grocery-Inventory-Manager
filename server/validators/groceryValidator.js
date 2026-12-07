import { z } from "zod";

export const grocerySchema = z.object({
  name: z.string().min(2, "Product name must be at least 2 characters").max(100),
  category: z.string().min(1, "Category is required"),
  description: z.string().optional(),
  quantity: z.coerce.number().min(0, "Quantity must be positive"),
  unit: z.string().min(1, "Unit is required"),
  minStock: z.coerce.number().min(0, "Minimum stock must be positive"),
  targetStock: z.coerce.number().min(0).optional(),
  purchasePrice: z.coerce.number().min(0, "Price must be positive").optional(),
  expiryDate: z.string().optional(),
  barcode: z.string().optional(),
  storageLocation: z.string().optional(),
});

export const quantityUpdateSchema = z.object({
  quantity: z.coerce.number().min(0, "Quantity cannot be negative"),
  reason: z.string().optional(),
});

export const idParamSchema = z.object({
  id: z.string().min(1, "Invalid ID"),
});
