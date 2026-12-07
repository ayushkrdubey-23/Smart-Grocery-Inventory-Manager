export default function ChartContainer({ children, title }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      {title && <h3 className="font-semibold text-gray-900 mb-4">{title}</h3>}
      {children}
    </div>
  );
}
