import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import categoryService from "../services/categoryService";
import { toast } from "react-hot-toast";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(true);
  const householdId = "current";

  useEffect(() => {
    categoryService.list(householdId).then((res) => { setCategories(res.data.data); setLoading(false); }).catch(() => setLoading(false));
  }, [householdId]);

  const create = async (e) => {
    e.preventDefault();
    try {
      const res = await categoryService.create({ name, description: desc, householdId });
      setCategories([res.data.data, ...categories]);
      setName("");
      setDesc("");
      toast.success("Category created");
    } catch (e) {
      toast.error("Failed to create category");
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete category?")) return;
    try {
      await categoryService.remove(id, householdId);
      setCategories(categories.filter((c) => (c.id ?? c._id) !== id));
      toast.success("Deleted");
    } catch (e) {
      toast.error(e.response?.data?.message || "Delete failed");
    }
  };

  if (loading) return <div className="flex justify-center py-20">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
        <p className="text-gray-500">Organize products by category</p>
      </div>
      <form onSubmit={create} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" value={name} onChange={(e) => setName(e.target.value)} placeholder="Category name" />
          <input className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description" />
          <button className="bg-brand-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-brand-700">Create</button>
        </div>
      </form>
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
        {categories.map((c) => (
          <div key={c.id ?? c._id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <p className="font-medium text-gray-900">{c.name}</p>
            <p className="text-sm text-gray-500">{c.description}</p>
            <button onClick={() => remove(c.id ?? c._id)} className="mt-3 text-xs text-red-600 hover:underline">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
