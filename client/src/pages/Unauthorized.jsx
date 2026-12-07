import { Link } from "react-router-dom";
import { AlertCircle } from "lucide-react";

export default function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mx-auto mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Unauthorized</h1>
        <p className="text-gray-500 mb-6">You don't have permission to access this page.</p>
        <Link to="/dashboard" className="bg-brand-600 text-white px-6 py-2 rounded-lg hover:bg-brand-700">Go to Dashboard</Link>
      </div>
    </div>
  );
}
