"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Owner, FitLife Gym",
    content: "GymOS completely transformed how we run our 3 branches. The attendance system alone saved us hours of manual work every week.",
    rating: 5
  },
  {
    name: "Priya Desai",
    role: "Head Trainer, Iron Paradise",
    content: "The custom workout plan builder is phenomenal. My clients love the app and it makes tracking their progress so much easier.",
    rating: 5
  },
  {
    name: "Amit Patel",
    role: "Founder, Muscle Factory",
    content: "Automated Razorpay payments mean zero awkward conversations about pending dues. The system just handles it beautifully.",
    rating: 5
  },
  {
    name: "Sneha Reddy",
    role: "Manager, Wellness Hub",
    content: "The dashboard is incredibly intuitive. I can see exactly how each branch is performing at a glance. Highly recommended!",
    rating: 4
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Trusted by gym owners</h2>
          <p className="text-neutral-400 text-lg">Don't just take our word for it. See what our partners have to say about GymOS.</p>
        </div>

        <div className="flex overflow-hidden relative w-full">
          {/* Fading edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
          
          <motion.div 
            className="flex gap-6 min-w-max"
            animate={{ x: [0, -1000] }}
            transition={{ 
              repeat: Infinity, 
              ease: "linear", 
              duration: 20 
            }}
          >
            {/* Duplicate array to create seamless loop */}
            {[...testimonials, ...testimonials, ...testimonials].map((testimonial, index) => (
              <div 
                key={index} 
                className="w-80 glass-card p-6 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-neutral-600"}`} />
                    ))}
                  </div>
                  <p className="text-neutral-300 mb-6 text-sm leading-relaxed">"{testimonial.content}"</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-neutral-400">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
