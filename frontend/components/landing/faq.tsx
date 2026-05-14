"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How long does it take to set up?",
    answer: "You can be up and running in less than 24 hours. Our team will help you migrate your existing data and set up your branches."
  },
  {
    question: "Do you support multiple branches?",
    answer: "Yes, GymOS is built specifically for multi-branch gym chains. You can manage all your locations from a single dashboard."
  },
  {
    question: "How does the automated payment work?",
    answer: "We integrate with Razorpay to handle subscriptions, one-time payments, and auto-renewals. The system automatically sends payment reminders and auto-generates GST invoices."
  },
  {
    question: "Is there a mobile app for members?",
    answer: "Yes, we provide a Progressive Web App (PWA) that members can install on their phones to view their workout plans, attendance, and make payments."
  },
  {
    question: "Can I try it before I buy?",
    answer: "Yes! We offer a 14-day free trial on all our plans so you can test out all the features before making a commitment."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Frequently asked questions</h2>
          <p className="text-neutral-400 text-lg">Got questions? We've got answers.</p>
        </div>

        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`glass-card rounded-2xl overflow-hidden transition-colors ${openIndex === index ? "border-violet-500/50" : "border-white/10 hover:border-white/20"}`}
            >
              <button
                className="w-full text-left p-6 flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-lg">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openIndex === index ? "rotate-180 text-violet-400" : "text-neutral-500"}`} />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 pt-0 text-neutral-400">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
