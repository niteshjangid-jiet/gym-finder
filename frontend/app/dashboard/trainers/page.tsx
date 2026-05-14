"use client";

import { motion } from "framer-motion";
import { Dumbbell, Star, Calendar } from "lucide-react";

export default function TrainersPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Trainers</h1>
          <p className="text-neutral-400 text-sm">Manage your training staff and their schedules.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div className="glass-card rounded-2xl p-6 border border-white/10">
          <div className="flex gap-4">
            <div className="w-16 h-16 rounded-full bg-violet-500 flex items-center justify-center text-xl font-bold">V</div>
            <div>
              <h3 className="font-bold text-lg">Vikram Singh</h3>
              <p className="text-sm text-neutral-400">Strength & Conditioning</p>
              <div className="flex items-center gap-1 mt-2">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="text-sm font-medium">4.9</span>
              </div>
            </div>
          </div>
          <div className="mt-6 flex gap-2">
            <button className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 py-2 rounded-lg text-sm transition-colors">View Profile</button>
            <button className="flex-1 bg-violet-600 hover:bg-violet-700 py-2 rounded-lg text-sm transition-colors">Schedule</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
