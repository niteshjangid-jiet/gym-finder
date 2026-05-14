"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    description: "Perfect for single location gyms just getting started.",
    priceMonthly: "₹1,999",
    priceYearly: "₹1,499",
    features: [
      "Up to 500 members",
      "1 branch location",
      "Basic attendance tracking",
      "Payment gateway integration",
      "Email support"
    ]
  },
  {
    name: "Pro",
    description: "Everything you need to grow your fitness business.",
    priceMonthly: "₹4,999",
    priceYearly: "₹3,999",
    popular: true,
    features: [
      "Unlimited members",
      "Up to 3 branch locations",
      "Advanced AI features",
      "Trainer scheduling",
      "Branded member PWA",
      "Priority 24/7 support"
    ]
  },
  {
    name: "Enterprise",
    description: "Custom solutions for large gym chains and franchises.",
    priceMonthly: "₹14,999",
    priceYearly: "₹11,999",
    features: [
      "Unlimited members",
      "Unlimited branches",
      "Custom analytics & reporting",
      "Dedicated account manager",
      "Custom integrations",
      "On-premise deployment option"
    ]
  }
];

export function Pricing() {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-violet-900/10 blur-[100px] rounded-full mix-blend-screen -z-10" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Simple, transparent pricing</h2>
          <p className="text-neutral-400 text-lg mb-8">Choose the plan that fits your business. No hidden fees.</p>
          
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm font-medium ${!isYearly ? "text-white" : "text-neutral-500"}`}>Monthly</span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="w-14 h-7 bg-white/10 rounded-full p-1 relative transition-colors hover:bg-white/20"
            >
              <motion.div 
                layout
                className="w-5 h-5 bg-cyan-400 rounded-full shadow-lg"
                animate={{ x: isYearly ? 28 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
            <span className={`text-sm font-medium ${isYearly ? "text-white" : "text-neutral-500"}`}>Yearly <span className="text-cyan-400 text-xs bg-cyan-400/10 px-2 py-0.5 rounded-full ml-1">Save 20%</span></span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl glass-card flex flex-col h-full ${plan.popular ? "border-violet-500/50 shadow-[0_0_30px_rgba(139,92,246,0.2)]" : "border-white/10"}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-violet-500 to-cyan-500 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                  MOST POPULAR
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-neutral-400 text-sm h-10">{plan.description}</p>
              </div>
              
              <div className="mb-8 flex-grow">
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold">{isYearly ? plan.priceYearly : plan.priceMonthly}</span>
                  <span className="text-neutral-400 text-sm">/mo</span>
                </div>
                
                <ul className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />
                      <span className="text-sm text-neutral-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <Link 
                href="/register" 
                className={`w-full py-3 rounded-full font-medium text-center transition-all ${
                  plan.popular 
                  ? "bg-white text-black hover:bg-neutral-200" 
                  : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                Get Started
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
