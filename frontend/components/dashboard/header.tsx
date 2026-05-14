"use client";

import { useState } from "react";
import { Bell, Search, Menu, User, Settings, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-white/10 glass-card sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-neutral-400 hover:text-white">
          <Menu className="w-5 h-5" />
        </button>
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
          <input 
            type="text" 
            placeholder="Search members, branches..." 
            className="bg-white/5 border border-white/10 rounded-full py-1.5 pl-9 pr-4 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all text-white placeholder:text-neutral-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-neutral-400 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="relative">
          <div 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="w-8 h-8 rounded-full bg-gradient-to-tr from-violet-500 to-cyan-500 flex items-center justify-center text-sm font-bold text-white shadow-[0_0_10px_rgba(139,92,246,0.5)] cursor-pointer"
          >
            A
          </div>
          
          <AnimatePresence>
            {showProfileMenu && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setShowProfileMenu(false)} 
                />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-48 bg-neutral-900 border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-white/10">
                    <p className="text-sm font-medium text-white">Admin User</p>
                    <p className="text-xs text-neutral-400 truncate">admin@gymos.com</p>
                  </div>
                  <div className="py-1">
                    <button 
                      onClick={() => { setShowProfileMenu(false); router.push("/dashboard/settings"); }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-neutral-300 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <User className="w-4 h-4" /> Profile
                    </button>
                    <button 
                      onClick={() => { setShowProfileMenu(false); router.push("/dashboard/settings"); }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-neutral-300 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <Settings className="w-4 h-4" /> Settings
                    </button>
                  </div>
                  <div className="py-1 border-t border-white/10">
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
