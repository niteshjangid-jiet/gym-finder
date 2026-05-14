"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CreditCard, IndianRupee, Loader2 } from "lucide-react";
import { toast } from "sonner";

function PaymentsContent() {
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState(4999);
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const memberId = searchParams.get("memberId");
  const planParam = searchParams.get("plan");

  useEffect(() => {
    if (planParam) {
      if (planParam.includes("Monthly")) setAmount(1999);
      else if (planParam.includes("Quarterly")) setAmount(4999);
      else if (planParam.includes("Yearly")) setAmount(14999);
    }
  }, [planParam]);

  const handlePayment = async () => {
    setLoading(true);
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
      const res = await fetch(`${backendUrl}/api/payment/create-order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ amount }),
      });
      
      const data = await res.json();
      
      if (!data.success) {
        throw new Error(data.error?.description || data.error || "Failed to create order");
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_dummy",
        amount: data.order.amount,
        currency: data.order.currency,
        name: "GymOS",
        description: "Membership Subscription",
        order_id: data.order.id,
        handler: function (response: any) {
          toast.success(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
          
          if (memberId) {
            const saved = localStorage.getItem("gymos_members");
            if (saved) {
              const members = JSON.parse(saved);
              const updatedMembers = members.map((m: any) => {
                if (m.id.toString() === memberId) {
                  const date = new Date();
                  if (planParam?.includes("Monthly")) date.setMonth(date.getMonth() + 1);
                  else if (planParam?.includes("Quarterly")) date.setMonth(date.getMonth() + 3);
                  else if (planParam?.includes("Yearly")) date.setFullYear(date.getFullYear() + 1);
                  else date.setMonth(date.getMonth() + 1);

                  const expiryDate = date.toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                  });
                  
                  return { ...m, status: "Active", expiry: expiryDate };
                }
                return m;
              });
              localStorage.setItem("gymos_members", JSON.stringify(updatedMembers));
            }
            
            setTimeout(() => {
              router.push("/dashboard/members");
            }, 1500);
          }
        },
        prefill: {
          name: "User",
          email: "user@example.com",
          contact: "9999999999"
        },
        theme: {
          color: "#8b5cf6" 
        }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on("payment.failed", function (response: any) {
        toast.error(`Payment Failed: ${response.error.description}`);
      });
      
      rzp.open();
    } catch (error: any) {
      toast.error(`Razorpay Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Payments & Subscriptions</h1>
          <p className="text-neutral-400 text-sm">Manage transactions and collect dues.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6 border border-white/10">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-violet-400" />
            Quick Payment Link
          </h3>
          <p className="text-sm text-neutral-400 mb-6">Create an instant checkout for a member subscription renewal.</p>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-300">Amount (₹)</label>
              <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-violet-500" />
            </div>
            
            <button 
              onClick={handlePayment} 
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl font-medium shadow-lg transition-all flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
              {loading ? "Connecting to Razorpay..." : "Initiate Checkout"}
            </button>
          </div>
        </div>

        <div className="glass-card rounded-2xl border border-white/10 overflow-hidden">
          <div className="p-4 border-b border-white/10 bg-black/20 font-medium">
            Recent Transactions
          </div>
          <div className="p-4 flex flex-col items-center justify-center min-h-[200px] text-neutral-500">
             <IndianRupee className="w-8 h-8 mb-2 opacity-20" />
             <p className="text-sm">No recent transactions</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PaymentsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-neutral-400">Loading payments...</div>}>
      <PaymentsContent />
    </Suspense>
  );
}
