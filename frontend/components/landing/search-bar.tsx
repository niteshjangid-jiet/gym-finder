"use client";

import { useState } from "react";
import { Search, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function SearchBar() {
  const [isFocused, setIsFocused] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  const suggestions = [
    { type: "Area", name: "Gyms in Sardarpura" },
    { type: "Category", name: "Yoga Classes" },
    { type: "Gym", name: "Iron Core Fitness" },
    { type: "Category", name: "Zumba Studios" },
  ];

  const handleSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    // Update URL and scroll to explore section
    router.push(`/?s=${encodeURIComponent(searchQuery)}#explore`);
    toast.success(`Searching for ${searchQuery} in Jodhpur...`);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto z-50">
      <div className={`relative flex items-center bg-neutral-900/80 backdrop-blur-xl border ${isFocused ? 'border-violet-500 shadow-[0_0_30px_rgba(139,92,246,0.3)]' : 'border-white/10'} rounded-full p-2 transition-all duration-300`}>
        <div className="flex items-center pl-4 pr-2 text-neutral-400">
          <MapPin className="w-5 h-5" />
          <select className="bg-transparent text-sm font-medium focus:outline-none appearance-none px-2 hidden sm:block cursor-pointer">
            <option>Jodhpur</option>
          </select>
        </div>

        <div className="w-px h-6 bg-white/10 mx-2 hidden sm:block" />

        <input
          type="text"
          placeholder="Search for gyms, yoga, zumba..."
          className="flex-1 bg-transparent border-none text-white focus:outline-none px-4 placeholder:text-neutral-500"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
        />

        <button
          onClick={() => handleSearch(query)}
          className="bg-gradient-to-r from-violet-600 to-cyan-500 p-3 rounded-full text-white shadow-lg hover:scale-110 active:scale-95 transition-all"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>

      <AnimatePresence>
        {isFocused && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-neutral-900/95 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="p-4">
              <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider mb-2 px-2">Trending Searches</p>
              <ul>
                {suggestions.map((item, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => {
                        setQuery(item.name);
                        handleSearch(item.name);
                      }}
                      className="w-full text-left px-2 py-3 hover:bg-white/5 rounded-xl flex items-center gap-3 transition-colors text-sm"
                    >
                      <Search className="w-4 h-4 text-neutral-500" />
                      <div>
                        <span className="text-white block">{item.name}</span>
                        <span className="text-xs text-violet-400">{item.type}</span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
