import { useState, useEffect } from "react";
import groceryService from "../services/groceryService";

export function useInventory(householdId) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await groceryService.list(householdId);
      setItems(res.data.data.items);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to load inventory");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (householdId) fetchItems();
  }, [householdId]);

  return { items, loading, error, refetch: fetchItems };
}
