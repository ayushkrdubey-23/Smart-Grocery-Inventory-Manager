import { useState } from "react";
import { Filter } from "lucide-react";

export default function GroceryFilters({ categories, onChange }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("");

  return (
    <div className="flex flex-wrap gap-3 items-end bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6">
      <div className="relative flex-1 min-w-[200px]">
        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          placeholder="Search products..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); onChange({ search: e.target.value }); }}
          className="pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none w-full"
        />
      </div>
      <select
        value={category}
        onChange={(e) => { setCategory(e.target.value); onChange({ category: e.target.value }); }}
        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
      >
        <option value="">All Categories</option>
        {categories.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
      <select
        value={stock}
        onChange={(e) => { setStock(e.target.value); onChange({ stockStatus: e.target.value }); }}
        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
      >
        <option value="">All Stock</option>
        <option value="low-stock">Low Stock</option>
        <option value="healthy">Healthy</option>
      </select>
    </div>
  );
}
