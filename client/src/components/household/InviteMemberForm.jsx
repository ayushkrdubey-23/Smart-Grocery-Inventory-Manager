import { useState } from "react";
import Input from "../common/Input";
import Select from "../common/Select";
import Button from "../common/Button";
import { toast } from "react-hot-toast";
import householdService from "../../services/householdService";

export default function InviteMemberForm({ householdId, onSuccess }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("member");

  const invite = async (e) => {
    e.preventDefault();
    try {
      await householdService.invite(householdId, { invitedEmail: email, role });
      toast.success("Invitation sent");
      setEmail("");
      onSuccess?.();
    } catch (e) {
      toast.error(e.response?.data?.message || "Invite failed");
    }
  };

  return (
    <form onSubmit={invite} className="space-y-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h3 className="font-semibold text-gray-900 mb-4">Invite Member</h3>
      <Input label="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <Select label="Role" value={role} onChange={(e) => setRole(e.target.value)} options={["member", "admin"]} />
      <Button type="submit">Send Invitation</Button>
    </form>
  );
}
