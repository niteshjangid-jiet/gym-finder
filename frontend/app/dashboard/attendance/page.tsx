"use client";

import { QrCode, Search, UserCheck } from "lucide-react";

export default function AttendancePage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Attendance & Check-ins</h1>
          <p className="text-neutral-400 text-sm">Monitor daily branch attendance and scan QR codes.</p>
        </div>
        <button className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-cyan-600/20">
          <QrCode className="w-4 h-4" />
          Scan QR Code
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6 border border-white/10 flex flex-col items-center justify-center min-h-[300px]">
          <div className="w-32 h-32 border-2 border-dashed border-cyan-500/50 rounded-xl flex items-center justify-center mb-4 bg-cyan-500/5">
            <QrCode className="w-12 h-12 text-cyan-500/50" />
          </div>
          <p className="text-neutral-400 text-sm text-center">Camera feed will appear here for scanning QR member cards.</p>
        </div>
        
        <div className="glass-card rounded-2xl border border-white/10 overflow-hidden">
          <div className="p-4 border-b border-white/10 bg-black/20 font-medium flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-emerald-400" /> Recent Check-ins
          </div>
          <div className="p-4 space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-violet-500 flex items-center justify-center text-xs font-bold">AK</div>
                <div>
                  <p className="font-medium text-sm">Arjun Kumar</p>
                  <p className="text-xs text-neutral-500">Pro Yearly</p>
                </div>
              </div>
              <span className="text-xs text-neutral-400">10 mins ago</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-xs font-bold">NM</div>
                <div>
                  <p className="font-medium text-sm">Neha Mishra</p>
                  <p className="text-xs text-neutral-500">Starter Monthly</p>
                </div>
              </div>
              <span className="text-xs text-neutral-400">25 mins ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
