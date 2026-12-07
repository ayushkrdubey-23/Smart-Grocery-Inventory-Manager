import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import GroceryForm from "../components/inventory/GroceryForm";
import groceryService from "../services/groceryService";
import { toast } from "react-hot-toast";

export default function EditGrocery() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const householdId = "current";

  useEffect(() => {
    groceryService.get(id, householdId).then((res) => { setItem(res.data.data); setLoading(false); }).catch(() => { toast.error("Not found"); navigate("/inventory"); });
  }, [id]);

  if (loading) return <div className="flex justify-center py-20">Loading...</div>;
  if (!item) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    try {
      await groceryService.update(id, data);
      toast.success("Updated");
      navigate(`/inventory/${id}`);
    } catch (e) {
      toast.error("Update failed");
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-2">
        <button onClick={() => navigate("/inventory")} className="text-gray-600 hover:text-brand-600 flex items-center gap-2"><ArrowLeft className="w-4 h-4" /> Back</button>
        <h1 className="text-2xl font-bold text-gray-900">Edit {item.name}</h1>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <form onSubmit={handleSubmit}>
          <GroceryForm initialData={item} onSuccess={() => navigate("/inventory")} householdId={householdId} />
        </form>
      </div>
    </div>
  );
}
