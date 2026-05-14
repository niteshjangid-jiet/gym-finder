"use client";

import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
          <p className="text-neutral-400 text-sm">Configure your gym parameters and preferences.</p>
        </div>
      </div>
      <div className="glass-card rounded-2xl p-6 border border-white/10 max-w-2xl">
        <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5" /> General Configuration
        </h3>
        <form className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm text-neutral-400">Gym Name</label>
            <input type="text" defaultValue="GymOS" className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-violet-500" />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-neutral-400">Support Email</label>
            <input type="email" defaultValue="support@gymos.com" className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-violet-500" />
          </div>
          <button type="button" className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
