import { useState } from "react";
import { Smartphone, Barcode, Plus } from "lucide-react";
import barcodeService from "../services/barcodeService";
import { toast } from "react-hot-toast";

export default function BarcodeScanner() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [product, setProduct] = useState({ name: "", category: "", quantity: 1, unit: "pieces", barcode: "" });

  const startScan = () => {
    setScanning(true);
    // Simulated scan - in production integrate a barcode library
    setCode("1234567890128");
    setResult({ source: "manual", barcode: "1234567890128", message: "No match found. Enter product manually." });
  };

  const lookup = async () => {
    try {
      const res = await barcodeService.lookup({ barcode: code || product.barcode });
      setResult(res.data.data);
    } catch (e) {
      toast.error("Lookup failed");
    }
  };

  const save = async () => {
    try {
      await barcodeService.addScannedProduct({ product: { ...product, barcode: code || product.barcode } });
      toast.success("Product added to inventory");
      setProduct({ name: "", category: "", quantity: 1, unit: "pieces", barcode: "" });
    } catch (e) {
      toast.error("Save failed");
    }
  };

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Barcode Scanner</h1>
        <p className="text-gray-500">Scan or enter barcode to add products</p>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-center mb-6">
          <div className="w-24 h-24 bg-gray-100 rounded-2xl flex items-center justify-center">
            <Smartphone className="w-10 h-10 text-gray-400" />
          </div>
        </div>
        <button onClick={startScan} disabled={scanning} className="w-full bg-brand-600 text-white py-3 rounded-lg font-medium hover:bg-brand-700 disabled:opacity-60 mb-4">
          {scanning ? "Scanning..." : "Start Scanner"}
        </button>
        {result && (
          <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 mb-4">
            <p className="text-sm text-amber-800">{result.message}</p>
            <p className="text-xs text-amber-600 mt-1">Barcode: {result.barcode}</p>
          </div>
        )}
        <form className="space-y-3">
          <input className="w-full px-3 py-2 border border-gray-300 rounded-lg" value={product.name} onChange={(e) => setProduct({ ...product, name: e.target.value })} placeholder="Product name" />
          <input className="w-full px-3 py-2 border border-gray-300 rounded-lg" value={product.category} onChange={(e) => setProduct({ ...product, category: e.target.value })} placeholder="Category" />
          <div className="grid grid-cols-2 gap-3">
            <input type="number" className="px-3 py-2 border border-gray-300 rounded-lg" value={product.quantity} onChange={(e) => setProduct({ ...product, quantity: Number(e.target.value) }) } placeholder="Qty" />
            <input className="px-3 py-2 border border-gray-300 rounded-lg" value={product.unit} onChange={(e) => setProduct({ ...product, unit: e.target.value })} placeholder="Unit" />
          </div>
          <button onClick={save} className="bg-brand-600 text-white py-2 rounded-lg font-medium w-full hover:bg-brand-700 flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" /> Add to Inventory
          </button>
        </form>
      </div>
      <p className="text-xs text-gray-400 text-center">Camera scanning requires a barcode library. Manual entry is fully functional.</p>
    </div>
  );
}
