"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Menu, X, ChevronRight } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "py-4" : "py-8"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <nav
          className={`flex items-center justify-between transition-all duration-500 px-6 ${
            scrolled 
              ? "glass-card py-3 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.4)] border-white/20" 
              : "bg-transparent py-0"
          }`}
        >
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div 
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-tr from-violet-600 to-cyan-500 p-2 rounded-xl text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]"
            >
              <Activity className="w-5 h-5" />
            </motion.div>
            <span className="font-bold text-2xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70 group-hover:to-white transition-all">
              GymOS
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <Link 
              href="#explore" 
              className="text-sm font-bold text-white hover:text-violet-400 transition-all relative group"
            >
              Explore Gyms
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-violet-500 transition-all group-hover:w-full" />
            </Link>
            {["Features", "Pricing", "Testimonials", "FAQ"].map((item) => (
              <Link 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="text-sm font-medium text-neutral-400 hover:text-white transition-all relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-violet-500 transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/login" className="text-sm font-medium text-neutral-400 hover:text-white transition-colors">
              Log in
            </Link>
            <Link 
              href="/register" 
              className="group relative inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold text-black bg-white rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl"
            >
              <span className="relative z-10 flex items-center gap-1">
                Get Started
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-4 right-4 mt-4 glass-card rounded-3xl overflow-hidden md:hidden border-white/20 shadow-2xl"
          >
            <div className="flex flex-col p-6 gap-6">
              <Link 
                href="#explore" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-bold text-white hover:text-violet-400"
              >
                Explore Gyms
              </Link>
              {["Features", "Pricing", "Testimonials", "FAQ"].map((item) => (
                <Link 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-neutral-300 hover:text-white"
                >
                  {item}
                </Link>
              ))}
              <div className="h-px bg-white/10 w-full"></div>
              <div className="flex flex-col gap-4">
                <Link 
                  href="/login" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-3 text-neutral-400 font-medium"
                >
                  Log in
                </Link>
                <Link 
                  href="/register" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-3 bg-white text-black rounded-2xl font-bold shadow-lg"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
