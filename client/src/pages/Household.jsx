import { useState, useEffect } from "react";
import { Plus, User, Landmark } from "lucide-react";
import householdService from "../services/householdService";
import InviteMemberForm from "../components/household/InviteMemberForm";
import MemberCard from "../components/household/MemberCard";
import { toast } from "react-hot-toast";

export default function Household() {
  const [household, setHousehold] = useState(null);
  const [members, setMembers] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [householdName, setHouseholdName] = useState("");
  const [loading, setLoading] = useState(true);
  const userId = "current-user";

  useEffect(() => {
    householdService.get({ householdId: "current" }).then((res) => {
      setHousehold(res.data.data?.[0]);
      setLoading(false);
    }).catch(() => setLoading(false));
    householdService.members("current", "current").then((res) => setMembers(res.data.data || [])).catch(() => setMembers([]));
  }, []);

  const create = async (e) => {
    e.preventDefault();
    try {
      const res = await householdService.create({ name: householdName });
      setHousehold(res.data.data);
      setShowCreate(false);
      setHouseholdName("");
      toast.success("Household created");
    } catch (e) {
      toast.error("Failed to create household");
    }
  };

  if (loading) return <div className="flex justify-center py-20">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Household</h1>
        <p className="text-gray-500">Share inventory with family members</p>
      </div>
      {!household ? (
        <form onSubmit={create} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-3 max-w-md">
          <input className="w-full px-3 py-2 border border-gray-300 rounded-lg" value={householdName} onChange={(e) => setHouseholdName(e.target.value)} placeholder="Household name" />
          <button className="bg-brand-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-brand-700">Create Household</button>
        </form>
      ) : (
        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <Landmark className="w-6 h-6 text-brand-600" />
              <h2 className="font-bold text-gray-900">{household.name}</h2>
            </div>
            <p className="text-gray-500 text-sm">{members.length} member(s)</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4">Members</h3>
            <div className="space-y-3">
              {members.map((m) => (
                <MemberCard key={m._id} member={m} role={m.role || "member"} />
              ))}
              {members.length === 0 && <p className="text-sm text-gray-500">No members.</p>}
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4">Invite Member</h3>
            <InviteMemberForm householdId={household._id} onSuccess={() => setMembers([...members])} />
          </div>
        </div>
      )}
    </div>
  );
}
