import { useState } from "react";
import Input from "../common/Input";
import Button from "../common/Button";

export default function ShoppingListForm({ onSubmit, householdId }) {
  const [name, setName] = useState("");
  const [items, setItems] = useState([{ name: "", quantity: 1, unit: "pieces" }]);

  const addItem = () => setItems([...items, { name: "", quantity: 1, unit: "pieces" }]);
  const removeItem = (i) => setItems(items.filter((_, idx) => idx !== i));

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit({ name, items });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input label="List Name" value={name} onChange={(e) => setName(e.target.value)} required />
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="flex gap-2">
            <Input value={item.name} onChange={(e) => { const n = [...items]; n[i].name = e.target.value; setItems(n); }} placeholder="Item name" />
            <Input type="number" value={item.quantity} onChange={(e) => { const n = [...items]; n[i].quantity = Number(e.target.value) || 0; setItems(n); }} placeholder="Qty" className="w-24" />
            <Input value={item.unit} onChange={(e) => { const n = [...items]; n[i].unit = e.target.value; setItems(n); }} placeholder="Unit" className="w-32" />
            <button type="button" onClick={() => removeItem(i)} className="p-2 text-red-500 hover:bg-red-50 rounded">×</button>
          </div>
        ))}
        <button type="button" onClick={addItem} className="text-sm text-brand-600 flex items-center gap-1">
          <span>+</span> Add item
        </button>
      </div>
      <Button type="submit">Create List</Button>
    </form>
  );
}
