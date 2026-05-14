"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Users, IndianRupee, Activity, Plus, Search, MoreVertical, Edit, Trash2 } from "lucide-react";

const branches = [
  {
    id: 1,
    name: "Downtown Central",
    location: "123 Main St, City Center",
    status: "active",
    members: 542,
    revenue: "₹12,45,000",
    attendance: 185,
    manager: "Rahul Sharma",
    capacity: 1000
  },
  {
    id: 2,
    name: "Westside Premium",
    location: "45 West Avenue, Tech Park",
    status: "active",
    members: 320,
    revenue: "₹8,50,000",
    attendance: 140,
    manager: "Priya Desai",
    capacity: 600
  },
  {
    id: 3,
    name: "North Hills Studio",
    location: "78 North Blvd, Hills",
    status: "maintenance",
    members: 180,
    revenue: "₹3,20,000",
    attendance: 45,
    manager: "Amit Patel",
    capacity: 300
  }
];

export default function BranchesPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Branches</h1>
          <p className="text-neutral-400 text-sm">Manage your gym locations and track their performance.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
            <input 
              type="text" 
              placeholder="Search branches..." 
              className="bg-white/5 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all text-white placeholder:text-neutral-500"
            />
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-violet-600/20"
          >
            <Plus className="w-4 h-4" />
            Add Branch
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {branches.map((branch, index) => (
          <motion.div
            key={branch.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card rounded-2xl border border-white/10 overflow-hidden hover:border-violet-500/50 transition-colors group"
          >
            <div className="p-6 border-b border-white/10 relative">
              <div className="absolute top-4 right-4">
                <button className="text-neutral-500 hover:text-white p-1 rounded-md hover:bg-white/10 transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-gradient-to-br from-violet-500/20 to-cyan-500/20 rounded-xl">
                  <MapPin className="w-6 h-6 text-violet-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">{branch.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`w-2 h-2 rounded-full ${branch.status === 'active' ? 'bg-emerald-400 animate-pulse' : 'bg-yellow-400'}`} />
                    <span className="text-xs font-medium text-neutral-400 capitalize">{branch.status}</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-neutral-400 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> {branch.location}
              </p>
            </div>
            
            <div className="p-6 bg-black/20 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-neutral-500 font-medium mb-1 flex items-center gap-1">
                  <Users className="w-3 h-3" /> Members
                </p>
                <p className="font-semibold">{branch.members} <span className="text-xs font-normal text-neutral-500">/ {branch.capacity}</span></p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 font-medium mb-1 flex items-center gap-1">
                  <Activity className="w-3 h-3" /> Today's Check-ins
                </p>
                <p className="font-semibold text-cyan-400">{branch.attendance}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-neutral-500 font-medium mb-1 flex items-center gap-1">
                  <IndianRupee className="w-3 h-3" /> Monthly Revenue
                </p>
                <p className="font-semibold text-emerald-400">{branch.revenue}</p>
              </div>
            </div>
            
            <div className="p-4 border-t border-white/10 flex justify-between items-center bg-white/5">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-violet-500 flex items-center justify-center text-[10px] font-bold text-white">
                  {branch.manager.charAt(0)}
                </div>
                <span className="text-xs text-neutral-300">Manager: {branch.manager}</span>
              </div>
              <button className="text-xs font-medium text-violet-400 hover:text-violet-300">View Details</button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Branch Modal - simplified for demo */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card w-full max-w-lg rounded-2xl border border-white/10 overflow-hidden"
          >
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <h2 className="text-xl font-bold">Add New Branch</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="text-neutral-400 hover:text-white">✕</button>
            </div>
            <div className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-300">Branch Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-violet-500" placeholder="e.g. Southside Studio" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-300">Location Address</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-violet-500" placeholder="Full address" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-300">Max Capacity</label>
                  <input type="number" className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-violet-500" placeholder="e.g. 500" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-neutral-300">Assign Manager</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-violet-500 appearance-none">
                    <option value="" className="bg-neutral-900">Select Manager...</option>
                    <option value="1" className="bg-neutral-900">Rahul Sharma</option>
                    <option value="2" className="bg-neutral-900">Priya Desai</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-white/10 bg-black/20 flex justify-end gap-3">
              <button onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 rounded-lg text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/5 transition-colors">Cancel</button>
              <button onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 rounded-lg text-sm font-medium bg-violet-600 hover:bg-violet-700 text-white transition-colors shadow-lg shadow-violet-600/20">Save Branch</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
