import { Link } from "react-router-dom";
import { FileText, ShoppingCart } from "lucide-react";

export default function RecipeCard({ recipe }) {
  return (
    <Link to={`/recipes/${recipe._id}`} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition block">
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-gray-900">{recipe.name}</h3>
        <ShoppingCart className="w-5 h-5 text-gray-400" />
      </div>
      <p className="text-sm text-gray-500 mb-3">{recipe.description}</p>
      <div className="flex gap-2">
        {recipe.ingredients?.slice(0, 3).map((ing, i) => (
          <span key={i} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">{ing.name}</span>
        ))}
        {recipe.ingredients && recipe.ingredients.length > 3 && <span className="text-xs text-gray-400">+{recipe.ingredients.length - 3}</span>}
      </div>
    </Link>
  );
}
