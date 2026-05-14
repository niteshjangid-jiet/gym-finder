import { Suspense } from "react";
import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { Pricing } from "@/components/landing/pricing";
import { Testimonials } from "@/components/landing/testimonials";
import { FAQ } from "@/components/landing/faq";
import Link from "next/link";
import { Activity, Twitter, Github, Linkedin } from "lucide-react";
import { Categories } from "@/components/landing/categories";
import { GymFinder } from "@/components/landing/gym-finder";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-violet-500/30">
      <Navbar />
      
      <main>
        <Hero />
        <Categories />
        <Suspense fallback={<div className="py-24 text-center">Loading gyms...</div>}>
          <GymFinder />
        </Suspense>
        <Features />
        <Pricing />
        <Testimonials />
        <FAQ />
        
        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-violet-900/20 -z-10" />
          <div className="container mx-auto px-4 md:px-6 relative">
            <div className="max-w-4xl mx-auto glass-card rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/20 blur-[80px] rounded-full mix-blend-screen" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-600/20 blur-[80px] rounded-full mix-blend-screen" />
              
              <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Ready to scale your fitness business?</h2>
              <p className="text-neutral-400 text-lg mb-10 max-w-2xl mx-auto">
                Join hundreds of gym owners who are already using GymOS to automate their operations and grow their revenue.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium text-black bg-white rounded-full hover:bg-neutral-200 transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl hover:shadow-white/25 gap-2"
                >
                  Start your 14-day free trial
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium text-white bg-white/10 backdrop-blur-md border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-white/10"
                >
                  Talk to Sales
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <Activity className="w-6 h-6 text-violet-500" />
                <span className="font-bold text-xl tracking-tighter">GymOS</span>
              </Link>
              <p className="text-neutral-400 text-sm mb-6">
                The enterprise platform for modern fitness chains.
              </p>
              <div className="flex gap-4 text-neutral-400">
                <Link href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></Link>
                <Link href="#" className="hover:text-white transition-colors"><Github className="w-5 h-5" /></Link>
                <Link href="#" className="hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></Link>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li><Link href="#features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">API Docs</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Integrations</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li><Link href="#" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Customers</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Subscribe to newsletter</h4>
              <p className="text-sm text-neutral-400 mb-4">Get the latest news and updates from GymOS.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-violet-500 transition-colors"
                />
                <button className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-500">
            <p>© 2026 GymOS. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
