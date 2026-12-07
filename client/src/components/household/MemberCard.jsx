export default function MemberCard({ member, role }) {
  return (
    <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600">
          {member.name?.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900">{member.name}</p>
          <p className="text-xs text-gray-500">{member.email}</p>
        </div>
      </div>
      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
        role === "owner" ? "bg-purple-100 text-purple-700" : role === "admin" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"
      }`}>
        {role}
      </span>
    </div>
  );
}
