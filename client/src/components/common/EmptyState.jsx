import { PackageX, ShoppingCart } from "lucide-react";

export default function EmptyState({ title, description, icon: Icon = PackageX, action, actionLabel }) {
  return (
    <div className="text-center py-12">
      <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mb-4">
        <Icon size={32} />
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 mb-6">{description}</p>
      {action && <button onClick={action} className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700">{actionLabel}</button>}
    </div>
  );
}
