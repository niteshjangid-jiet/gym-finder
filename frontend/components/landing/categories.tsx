"use client";

import { motion } from "framer-motion";
import { Dumbbell, Activity, Heart, Zap, Timer, Users } from "lucide-react";

const categories = [
  { name: "Gym", icon: Dumbbell, color: "from-cyan-500 to-blue-500", delay: 0 },
  { name: "Yoga", icon: Heart, color: "from-violet-500 to-purple-500", delay: 0.1 },
  { name: "Zumba", icon: Users, color: "from-pink-500 to-rose-500", delay: 0.2 },
  { name: "Crossfit", icon: Zap, color: "from-orange-500 to-red-500", delay: 0.3 },
  { name: "Cardio", icon: Activity, color: "from-emerald-500 to-green-500", delay: 0.4 },
  { name: "Personal Training", icon: Timer, color: "from-amber-500 to-yellow-500", delay: 0.5 },
];

export function Categories() {
  return (
    <section className="py-20 relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 md:text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Explore by <span className="gradient-text">Category</span></h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg">Find the perfect workout style that fits your fitness goals and lifestyle.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: category.delay }}
              whileHover={{ y: -5, scale: 1.05 }}
              className="group cursor-pointer"
            >
              <div className="glass-card p-6 rounded-3xl border border-white/5 hover:border-white/20 transition-all duration-300 h-full flex flex-col items-center justify-center text-center gap-4 relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${category.color} p-0.5 shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                  <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h3 className="font-semibold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-neutral-300 transition-all duration-300">
                  {category.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
