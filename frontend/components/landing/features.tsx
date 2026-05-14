"use client";

import { motion } from "framer-motion";
import { Users, BarChart3, QrCode, CreditCard, Dumbbell, BrainCircuit } from "lucide-react";

const features = [
  {
    title: "Multi-Branch Management",
    description: "Manage multiple gym locations from a single unified dashboard. Track performance, revenue, and attendance across all your branches.",
    icon: <BarChart3 className="w-6 h-6 text-violet-400" />,
  },
  {
    title: "Smart Attendance System",
    description: "QR code check-ins and live attendance boards. Track peak hours and monitor member retention automatically.",
    icon: <QrCode className="w-6 h-6 text-cyan-400" />,
  },
  {
    title: "Automated Payments",
    description: "Seamless Razorpay integration for subscriptions, one-time payments, and auto-renewals with automatic GST invoicing.",
    icon: <CreditCard className="w-6 h-6 text-emerald-400" />,
  },
  {
    title: "Trainer Scheduling",
    description: "Allow members to book sessions with trainers. Track trainer utilization rates and commission payouts easily.",
    icon: <Users className="w-6 h-6 text-orange-400" />,
  },
  {
    title: "Custom Workout Plans",
    description: "Trainers can build and assign personalized workout routines to members with detailed sets, reps, and video guides.",
    icon: <Dumbbell className="w-6 h-6 text-indigo-400" />,
  },
  {
    title: "AI-Powered Insights",
    description: "Leverage AI to suggest personalized diet plans and workout adjustments based on member progress and goals.",
    icon: <BrainCircuit className="w-6 h-6 text-pink-400" />,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
};

export function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Everything you need to run your fitness empire</h2>
          <p className="text-neutral-400 text-lg">Replace your patchwork of tools with a single, powerful platform built specifically for modern gym chains.</p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:border-violet-500/50 transition-colors"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 group-hover:-rotate-12 duration-500">
                {feature.icon}
              </div>
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-white/10 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-neutral-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
