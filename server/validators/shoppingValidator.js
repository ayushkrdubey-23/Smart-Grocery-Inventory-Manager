import { z } from "zod";

export const shoppingListSchema = z.object({
  name: z.string().min(2, "List name must be at least 2 characters"),
});

export const shoppingItemSchema = z.object({
  name: z.string().min(1),
  quantity: z.coerce.number().min(0),
  unit: z.string().min(1),
  purchased: z.boolean().optional(),
});

export const itemIdParamSchema = z.object({
  itemId: z.string().min(1),
});
