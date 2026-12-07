export default function Skeleton({ className = "", h = "16", w = "full" }) {
  return <div className={`animate-pulse bg-gray-200 rounded h-${h} ${w === "full" ? "w-full" : `w-${w}`} ${className}`} />;
}
