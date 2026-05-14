"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, Plus, MoreHorizontal, Download, Filter, CreditCard } from "lucide-react";
import { toast } from "sonner";

const DEFAULT_MEMBERS = [
  {
    id: 1,
    initials: "RS",
    name: "Rahul Sharma",
    email: "rahul@example.com",
    plan: "Pro Yearly",
    branch: "Downtown Central",
    status: "Active",
    expiry: "Dec 15, 2026",
    color: "from-violet-500 to-cyan-500"
  }
];

export default function MembersPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [activeMenuId, setActiveMenuId] = useState<number | null>(null);
  const [viewingMember, setViewingMember] = useState<any | null>(null);

  // State to hold our members so we can dynamically add them
  const [members, setMembers] = useState(DEFAULT_MEMBERS);

  useEffect(() => {
    const saved = localStorage.getItem("gymos_members");
    if (saved) {
      setMembers(JSON.parse(saved));
    }
  }, []);

  // State for the new member form
  const [newMember, setNewMember] = useState({
    name: "",
    email: "",
    phone: "",
    branch: "Downtown Central",
    plan: "Monthly"
  });

  const handleAddMember = () => {
    if (!newMember.name || !newMember.email) {
      toast.error("Please fill in the name and email!");
      return;
    }

    const initials = newMember.name.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);

    const newMemberData = {
      id: Date.now(),
      initials: initials || "U",
      name: newMember.name,
      email: newMember.email,
      plan: newMember.plan,
      branch: newMember.branch,
      status: "Pending", // Until payment is made
      expiry: "N/A",
      color: "from-orange-500 to-red-500" // different color for new members
    };

    const updatedMembers = [newMemberData, ...members];
    setMembers(updatedMembers);
    localStorage.setItem("gymos_members", JSON.stringify(updatedMembers));
    
    toast.success("Member added successfully! Redirecting to payment...");
    setIsAddModalOpen(false);
    
    setTimeout(() => {
      router.push(`/dashboard/payments?memberId=${newMemberData.id}&plan=${newMemberData.plan}`);
    }, 1500);
  };

  const filteredMembers = members.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          m.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || m.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Members</h1>
          <p className="text-neutral-400 text-sm">Manage your gym members, memberships, and profiles.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-violet-600/20"
          >
            <Plus className="w-4 h-4" />
            Add Member
          </button>
        </div>
      </div>

      <div className="glass-card rounded-2xl border border-white/10 overflow-hidden">
        <div className="p-4 border-b border-white/10 flex flex-col sm:flex-row gap-4 justify-between bg-black/20">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email or phone..." 
              className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all text-white placeholder:text-neutral-500"
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm font-medium text-neutral-300 focus:outline-none focus:border-violet-500 appearance-none cursor-pointer hover:text-white transition-colors"
            >
              <option className="bg-neutral-900" value="All">All Status</option>
              <option className="bg-neutral-900" value="Active">Active</option>
              <option className="bg-neutral-900" value="Pending">Pending</option>
            </select>
          </div>
        </div>
        
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left text-sm text-neutral-400 relative">
            <thead className="text-xs text-neutral-500 uppercase bg-black/40 border-b border-white/10">
              <tr>
                <th className="px-6 py-4 font-medium">Member</th>
                <th className="px-6 py-4 font-medium">Plan</th>
                <th className="px-6 py-4 font-medium">Branch</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Expiry</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map((member) => (
                <tr key={member.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${member.color} flex items-center justify-center text-white font-bold text-xs`}>
                        {member.initials}
                      </div>
                      <div>
                        <div className="font-medium text-white">{member.name}</div>
                        <div className="text-xs">{member.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">{member.plan}</td>
                  <td className="px-6 py-4">{member.branch}</td>
                  <td className="px-6 py-4">
                    {member.status === 'Active' ? (
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 shadow-[0_0_10px_rgba(52,211,153,0.05)]">
                        {member.status}
                      </span>
                    ) : (
                      <button 
                        onClick={() => {
                          toast.info(`Opening payment for ${member.name}`);
                          router.push(`/dashboard/payments?memberId=${member.id}&plan=${member.plan}`);
                        }}
                        className="group relative px-2.5 py-1 rounded-full text-xs font-medium bg-orange-400/10 text-orange-400 border border-orange-400/20 hover:bg-orange-500 hover:text-white transition-all cursor-pointer shadow-[0_0_10px_rgba(251,146,60,0.1)] active:scale-95"
                        title="Click to complete payment"
                      >
                        <span className="flex items-center gap-1">
                          {member.status}
                          <CreditCard className="w-3 h-3 group-hover:scale-110 transition-transform" />
                        </span>
                      </button>
                    )}
                  </td>
                  <td className="px-6 py-4">{member.expiry}</td>
                  <td className="px-6 py-4 text-right relative">
                    <button 
                      onClick={() => setActiveMenuId(activeMenuId === member.id ? null : member.id)}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                    
                    {activeMenuId === member.id && (
                      <div className="absolute right-8 top-10 w-40 bg-neutral-900 border border-white/10 rounded-xl shadow-xl z-50 py-2 overflow-hidden flex flex-col text-left">
                        <button 
                          onClick={() => { setViewingMember(member); setActiveMenuId(null); }}
                          className="px-4 py-2 hover:bg-white/5 text-sm text-neutral-300 hover:text-white transition-colors text-left"
                        >
                          View Profile
                        </button>
                        <button 
                          onClick={() => { toast.info(`Editing plan for ${member.name}`); setActiveMenuId(null); }}
                          className="px-4 py-2 hover:bg-white/5 text-sm text-neutral-300 hover:text-white transition-colors text-left"
                        >
                          Edit Plan
                        </button>
                        <div className="h-px w-full bg-white/10 my-1"></div>
                        <button 
                          onClick={() => {
                            const newMembers = members.filter(m => m.id !== member.id);
                            setMembers(newMembers);
                            localStorage.setItem("gymos_members", JSON.stringify(newMembers));
                            toast.error(`${member.name} removed`);
                            setActiveMenuId(null);
                          }}
                          className="px-4 py-2 hover:bg-red-500/20 text-sm text-red-400 transition-colors text-left"
                        >
                          Remove Member
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card w-full max-w-2xl rounded-2xl border border-white/10 overflow-hidden"
          >
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <h2 className="text-xl font-bold">Add New Member</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="text-neutral-400 hover:text-white">✕</button>
            </div>
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-300">Full Name</label>
                  <input 
                    type="text" 
                    value={newMember.name}
                    onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-violet-500" 
                    placeholder="John Doe" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-300">Email</label>
                  <input 
                    type="email" 
                    value={newMember.email}
                    onChange={(e) => setNewMember({...newMember, email: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-violet-500" 
                    placeholder="john@example.com" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-300">Phone</label>
                  <input 
                    type="tel" 
                    value={newMember.phone}
                    onChange={(e) => setNewMember({...newMember, phone: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-violet-500" 
                    placeholder="+91 9876543210" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-300">Branch</label>
                  <select 
                    value={newMember.branch}
                    onChange={(e) => setNewMember({...newMember, branch: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-violet-500 appearance-none"
                  >
                    <option className="bg-neutral-900">Downtown Central</option>
                  </select>
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-sm font-medium text-neutral-300">Membership Plan</label>
                  <div className="grid grid-cols-3 gap-3">
                    <button 
                      onClick={() => setNewMember({...newMember, plan: "Monthly"})}
                      className={`border rounded-lg p-3 text-left transition-colors ${newMember.plan === 'Monthly' ? 'border-violet-500 bg-violet-500/10' : 'border-white/10 hover:border-white/20 bg-white/5'}`}
                    >
                      <div className="font-semibold text-white">Monthly</div>
                      <div className={`text-xs mt-1 ${newMember.plan === 'Monthly' ? 'text-violet-300' : 'text-neutral-400'}`}>₹1,999/mo</div>
                    </button>
                    <button 
                      onClick={() => setNewMember({...newMember, plan: "Quarterly"})}
                      className={`border rounded-lg p-3 text-left transition-colors ${newMember.plan === 'Quarterly' ? 'border-violet-500 bg-violet-500/10' : 'border-white/10 hover:border-white/20 bg-white/5'}`}
                    >
                      <div className="font-semibold text-white">Quarterly</div>
                      <div className={`text-xs mt-1 ${newMember.plan === 'Quarterly' ? 'text-violet-300' : 'text-neutral-400'}`}>₹4,999/3mo</div>
                    </button>
                    <button 
                      onClick={() => setNewMember({...newMember, plan: "Yearly"})}
                      className={`border rounded-lg p-3 text-left transition-colors ${newMember.plan === 'Yearly' ? 'border-violet-500 bg-violet-500/10' : 'border-white/10 hover:border-white/20 bg-white/5'}`}
                    >
                      <div className="font-semibold text-white">Yearly</div>
                      <div className={`text-xs mt-1 ${newMember.plan === 'Yearly' ? 'text-violet-300' : 'text-neutral-400'}`}>₹14,999/yr</div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-white/10 bg-black/20 flex justify-end gap-3">
              <button onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 rounded-lg text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/5 transition-colors">Cancel</button>
              <button onClick={handleAddMember} className="px-4 py-2 rounded-lg text-sm font-medium bg-violet-600 hover:bg-violet-700 text-white transition-colors shadow-lg shadow-violet-600/20">Save & Proceed to Payment</button>
            </div>
          </motion.div>
        </div>
      )}

      {viewingMember && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card w-full max-w-md rounded-2xl border border-white/10 overflow-hidden"
          >
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <h2 className="text-xl font-bold">Member Details</h2>
              <button onClick={() => setViewingMember(null)} className="text-neutral-400 hover:text-white">✕</button>
            </div>
            <div className="p-8 flex flex-col items-center">
              <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${viewingMember.color} flex items-center justify-center text-white font-bold text-3xl mb-4 shadow-xl`}>
                {viewingMember.initials}
              </div>
              <h3 className="text-2xl font-bold text-white">{viewingMember.name}</h3>
              <p className="text-neutral-400 mb-6">{viewingMember.email}</p>
              
              <div className="w-full grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-3 rounded-xl border border-white/5 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 mb-1">Plan</p>
                  <p className="font-semibold text-white">{viewingMember.plan}</p>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/5 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 mb-1">Status</p>
                  <p className={`font-semibold ${viewingMember.status === 'Active' ? 'text-emerald-400' : 'text-orange-400'}`}>{viewingMember.status}</p>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/5 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 mb-1">Branch</p>
                  <p className="font-semibold text-white">{viewingMember.branch}</p>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/5 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 mb-1">Expires</p>
                  <p className="font-semibold text-white">{viewingMember.expiry}</p>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-white/10 bg-black/20 text-center">
              <button onClick={() => setViewingMember(null)} className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-2 rounded-lg text-sm font-medium transition-colors">
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
