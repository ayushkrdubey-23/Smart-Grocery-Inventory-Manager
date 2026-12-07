import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "react-hot-toast";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";

const schema = z.object({
  name: z.string().min(2, "Name required"),
  category: z.string().min(1, "Category required"),
  description: z.string().optional(),
  quantity: z.coerce.number().min(0),
  unit: z.string().min(1),
  minStock: z.coerce.number().min(0),
  targetStock: z.coerce.number().min(0).optional(),
  purchasePrice: z.coerce.number().min(0).optional(),
  expiryDate: z.string().optional(),
  barcode: z.string().optional(),
  storageLocation: z.string().optional(),
});

export default function GroceryForm({ initialData, onSuccess, householdId }) {
  const [image, setImage] = useState(null);
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: initialData?.name || "",
      category: initialData?.category || "",
      description: initialData?.description || "",
      quantity: initialData?.quantity || 0,
      unit: initialData?.unit || "pieces",
      minStock: initialData?.minStock || 0,
      targetStock: initialData?.targetStock || 0,
      purchasePrice: initialData?.purchasePrice || 0,
      expiryDate: initialData?.expiryDate ? new Date(initialData.expiryDate).toISOString().split("T")[0] : "",
      barcode: initialData?.barcode || "",
      storageLocation: initialData?.storageLocation || "",
    },
  });

  const onSubmit = async (data) => {
    try {
      const body = new FormData();
      Object.entries(data).forEach(([k, v]) => body.append(k, v));
      if (image) body.append("image", image);
      body.append("householdId", householdId);
      body.append("createdBy", "current-user");
      // We'll call via groceryService.create expecting multipart
      const res = await fetch("/api/grocery", {
        method: "POST",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        body,
      });
      if (!res.ok) throw new Error("Failed");
      toast.success("Product saved");
      onSuccess?.();
    } catch (err) {
      toast.error(err.message || "Save failed");
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Product Name" {...form.register("name")} />
        <Select label="Category" options={["Fruits","Vegetables","Dairy","Grains","Bakery","Beverages","Snacks","Meat","Frozen Foods","Spices","Household Essentials","Other"]} {...form.register("category")} />
      </div>
      <Input label="Description" {...form.register("description")} />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Input label="Quantity" type="number" {...form.register("quantity")} />
        <Input label="Unit" {...form.register("unit")} />
        <Input label="Min Stock" type="number" {...form.register("minStock")} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Price" type="number" {...form.register("purchasePrice")} />
        <Input label="Expiry Date" type="date" {...form.register("expiryDate")} />
      </div>
      <Input label="Barcode" {...form.register("barcode")} />
      <Input label="Storage Location" {...form.register("storageLocation")} />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0])} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100" />
      </div>
      <div className="flex gap-2 pt-4">
        <Button type="submit">Save Product</Button>
        <Button type="button" variant="outline" onClick={() => onSuccess?.()}>Cancel</Button>
      </div>
    </form>
  );
}
