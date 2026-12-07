import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "react-hot-toast";
import Input from "../common/Input";

const schema = z.object({
  name: z.string().min(2, "Name required"),
  description: z.string().optional(),
  instructions: z.string().min(1, "Instructions required"),
});

export default function RecipeForm({ initialData, onSuccess, householdId }) {
  const [ingredients, setIngredients] = useState(initialData?.ingredients || [{ name: "", quantity: 1, unit: "pieces" }]);
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: initialData?.name || "", description: initialData?.description || "", instructions: initialData?.instructions || "" },
  });

  const add = () => setIngredients([...ingredients, { name: "", quantity: 1, unit: "pieces" }]);
  const rem = (i) => setIngredients(ingredients.filter((_, idx) => idx !== i));

  const onSubmit = async (data) => {
    try {
      const res = await fetch("/api/recipes", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: JSON.stringify({ ...data, ingredients, householdId }),
      });
      if (!res.ok) throw new Error("Failed");
      toast.success("Recipe saved");
      onSuccess?.();
    } catch (e) {
      toast.error("Save failed");
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <Input label="Recipe Name" {...form.register("name")} />
      <Input label="Description" {...form.register("description")} />
      <Input label="Instructions" {...form.register("instructions")} />
      <div className="space-y-3">
        <h4 className="font-medium text-gray-900">Ingredients</h4>
        {ingredients.map((ing, i) => (
          <div key={i} className="flex gap-2">
            <Input value={ing.name} onChange={(e) => { const n = [...ingredients]; n[i].name = e.target.value; setIngredients(n); }} placeholder="Ingredient" />
            <Input type="number" value={ing.quantity} onChange={(e) => { const n = [...ingredients]; n[i].quantity = Number(e.target.value); setIngredients(n); }} placeholder="Qty" className="w-24" />
            <Input value={ing.unit} onChange={(e) => { const n = [...ingredients]; n[i].unit = e.target.value; setIngredients(n); }} placeholder="Unit" className="w-32" />
            <button type="button" onClick={() => rem(i)} className="p-2 text-red-500 hover:bg-red-50 rounded">×</button>
          </div>
        ))}
        <button type="button" onClick={add} className="text-sm text-brand-600">+ Add ingredient</button>
      </div>
      <Button type="submit">Save Recipe</Button>
    </form>
  );
}

function Button({ children, type = "button", className = "" }) {
  return <button type={type} className={`px-4 py-2 rounded-lg font-medium bg-brand-600 text-white hover:bg-brand-700 ${className}`}>{children}</button>;
}
