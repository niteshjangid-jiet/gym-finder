"use client";

import { BarChart3 } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics & Reports</h1>
          <p className="text-neutral-400 text-sm">Deep dive into your business metrics.</p>
        </div>
      </div>
      <div className="glass-card rounded-2xl p-12 border border-white/10 flex flex-col items-center justify-center text-center">
        <BarChart3 className="w-16 h-16 text-violet-500 mb-4 opacity-50" />
        <h2 className="text-xl font-bold mb-2">Advanced Analytics</h2>
        <p className="text-neutral-400 max-w-md">Detailed PDF and Excel reports are currently being generated based on this week's data. Check back shortly.</p>
      </div>
    </div>
  );
}
