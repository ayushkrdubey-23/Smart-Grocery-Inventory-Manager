import { useState, useEffect } from "react";
import { Plus, FileText, ShoppingCart } from "lucide-react";
import recipeService from "../services/recipeService";
import { toast } from "react-hot-toast";

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const householdId = "current";

  useEffect(() => {
    recipeService.list(householdId).then((res) => { setRecipes(res.data.data); setLoading(false); }).catch(() => setLoading(false));
  }, [householdId]);

  const create = async (data) => {
    try {
      const res = await recipeService.create({ ...data, householdId });
      setRecipes([res.data.data, ...recipes]);
      setShowForm(false);
      toast.success("Recipe created");
    } catch (e) {
      toast.error("Failed to create recipe");
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete recipe?")) return;
    try {
      await recipeService.remove(id, householdId);
      setRecipes(recipes.filter((r) => r._id !== id));
      toast.success("Deleted");
    } catch (e) {
      toast.error("Delete failed");
    }
  };

  if (loading) return <div className="flex justify-center py-20">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Recipes</h1>
          <p className="text-gray-500">Create recipes and generate shopping lists</p>
        </div>
        <button onClick={() => setShowForm(true)} className="bg-brand-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-brand-700 flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Recipe
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {recipes.length === 0 ? (
          <div className="col-span-full text-center py-20 text-gray-500">No recipes yet.</div>
        ) : (
          recipes.map((r) => (
            <div key={r._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{r.name}</h3>
                <FileText className="w-5 h-5 text-gray-400" />
              </div>
              <p className="text-sm text-gray-500 mb-3">{r.description}</p>
              <div className="flex gap-2">
                {r.ingredients?.slice(0, 3).map((ing, i) => (
                  <span key={i} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">{ing.name}</span>
                ))}
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={() => recipeService.generateShoppingListFromRecipe(r._id, householdId)} className="flex-1 bg-blue-600 text-white py-2 rounded-xs text-xs hover:bg-blue-700">Generate List</button>
                <button onClick={() => remove(r._id)} className="px-2 text-red-600 hover:bg-red-50 rounded">Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
      {showForm && <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
        <h3 className="font-semibold text-gray-900 mb-4">New Recipe</h3>
        <form className="space-y-4">
          <input className="w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="Recipe name" />
          <input className="w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="Description" />
          <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg" placeholder="Instructions" />
          <div className="flex gap-2">
            <input className="flex-1 px-3 py-2 border border-gray-300 rounded-lg" placeholder="Ingredient" />
            <input type="number" className="w-20 px-3 py-2 border border-gray-300 rounded-lg" placeholder="Qty" />
            <input className="w-32 px-3 py-2 border border-gray-300 rounded-lg" placeholder="Unit" />
          </div>
          <button className="bg-brand-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-brand-700">Save Recipe</button>
        </form>
      </div>}
    </div>
  );
}
