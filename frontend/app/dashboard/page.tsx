"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Users, 
  IndianRupee, 
  Activity as ActivityIcon, 
  Dumbbell, 
  ArrowUpRight, 
  ArrowDownRight,
  Plus,
  Calendar,
  MoreHorizontal,
  QrCode
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";

const revenueData = [
  { name: "Jan", total: 120000 },
  { name: "Feb", total: 150000 },
  { name: "Mar", total: 180000 },
  { name: "Apr", total: 220000 },
  { name: "May", total: 250000 },
  { name: "Jun", total: 280000 },
  { name: "Jul", total: 310000 },
];

const growthData = [
  { name: "Mon", new: 12, churned: 2 },
  { name: "Tue", new: 15, churned: 1 },
  { name: "Wed", new: 8, churned: 0 },
  { name: "Thu", new: 20, churned: 3 },
  { name: "Fri", new: 25, churned: 1 },
  { name: "Sat", new: 30, churned: 4 },
  { name: "Sun", new: 18, churned: 2 },
];

const recentActivity = [
  { id: 1, type: "check_in", user: "Rahul S.", branch: "Downtown", time: "10 mins ago" },
  { id: 2, type: "payment", user: "Priya D.", amount: "₹4,999", time: "25 mins ago" },
  { id: 3, type: "new_member", user: "Amit P.", branch: "Westside", time: "1 hour ago" },
  { id: 4, type: "session_booked", user: "Sneha R.", trainer: "Vikram", time: "2 hours ago" },
];

const stats = [
  { 
    title: "Total Revenue", 
    value: "₹24,50,000", 
    change: "+12.5%", 
    trend: "up", 
    icon: IndianRupee,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10"
  },
  { 
    title: "Active Members", 
    value: "1,248", 
    change: "+5.2%", 
    trend: "up", 
    icon: Users,
    color: "text-violet-400",
    bg: "bg-violet-400/10"
  },
  { 
    title: "Today's Attendance", 
    value: "456", 
    change: "-2.1%", 
    trend: "down", 
    icon: ActivityIcon,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10"
  },
  { 
    title: "Trainer Sessions", 
    value: "184", 
    change: "+8.4%", 
    trend: "up", 
    icon: Dumbbell,
    color: "text-orange-400",
    bg: "bg-orange-400/10"
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
          <p className="text-neutral-400 text-sm">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            <Calendar className="w-4 h-4" />
            Last 30 Days
          </button>
          <Link href="/dashboard/members" className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-violet-600/20">
            <Plus className="w-4 h-4" />
            Add Member
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-5 rounded-2xl border border-white/10 relative overflow-hidden group hover:border-white/20 transition-colors"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-xl ${stat.bg}`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${stat.trend === 'up' ? 'bg-emerald-400/10 text-emerald-400' : 'bg-red-400/10 text-red-400'}`}>
                {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </div>
            </div>
            <div>
              <p className="text-neutral-400 text-sm font-medium">{stat.title}</p>
              <h3 className="text-2xl font-bold mt-1 tracking-tight">{stat.value}</h3>
            </div>
            
            {/* Decorative background graph line */}
            <svg className="absolute bottom-0 right-0 w-32 h-16 opacity-20 transform translate-y-2 translate-x-4" viewBox="0 0 100 50">
              <path d={stat.trend === 'up' ? "M0 50 Q 25 25, 50 40 T 100 10" : "M0 10 Q 25 25, 50 20 T 100 50"} fill="none" stroke="currentColor" strokeWidth="3" className={stat.color} />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass-card p-6 rounded-2xl border border-white/10"
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-semibold text-lg">Revenue Overview</h3>
              <p className="text-neutral-400 text-sm">Monthly recurring revenue (MRR)</p>
            </div>
            <button className="p-2 hover:bg-white/5 rounded-lg text-neutral-400 transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#a3a3a3', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#a3a3a3', fontSize: 12 }} tickFormatter={(val) => `₹${val/1000}k`} dx={-10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="total" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col"
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-semibold text-lg">Member Growth</h3>
              <p className="text-neutral-400 text-sm">New vs Churned this week</p>
            </div>
          </div>
          <div className="flex-1 h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={growthData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#a3a3a3', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#a3a3a3', fontSize: 12 }} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#18181b', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                />
                <Bar dataKey="new" fill="#22d3ee" radius={[4, 4, 0, 0]} />
                <Bar dataKey="churned" fill="#f43f5e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Activity and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="lg:col-span-2 glass-card p-6 rounded-2xl border border-white/10"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-lg">Recent Activity</h3>
            <button className="text-sm text-violet-400 hover:text-violet-300 font-medium transition-colors">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.type === 'check_in' ? 'bg-cyan-400/10 text-cyan-400' :
                    activity.type === 'payment' ? 'bg-emerald-400/10 text-emerald-400' :
                    activity.type === 'new_member' ? 'bg-violet-400/10 text-violet-400' :
                    'bg-orange-400/10 text-orange-400'
                  }`}>
                    {activity.type === 'check_in' && <QrCode className="w-5 h-5" />}
                    {activity.type === 'payment' && <IndianRupee className="w-5 h-5" />}
                    {activity.type === 'new_member' && <Users className="w-5 h-5" />}
                    {activity.type === 'session_booked' && <Calendar className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="font-medium text-sm text-white">
                      {activity.type === 'check_in' && `${activity.user} checked in at ${activity.branch}`}
                      {activity.type === 'payment' && `${activity.user} paid ${activity.amount}`}
                      {activity.type === 'new_member' && `${activity.user} joined ${activity.branch}`}
                      {activity.type === 'session_booked' && `${activity.user} booked session with ${activity.trainer}`}
                    </p>
                    <p className="text-xs text-neutral-500">{activity.time}</p>
                  </div>
                </div>
                <button className="p-2 hover:bg-white/10 rounded-lg text-neutral-400 transition-colors">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass-card p-6 rounded-2xl border border-white/10"
        >
          <h3 className="font-semibold text-lg mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/dashboard/members" className="flex flex-col items-center justify-center p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all gap-2 group">
              <div className="p-2 rounded-full bg-violet-400/10 text-violet-400 group-hover:scale-110 transition-transform">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">Add Member</span>
            </Link>
            <Link href="/dashboard/attendance" className="flex flex-col items-center justify-center p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all gap-2 group">
              <div className="p-2 rounded-full bg-cyan-400/10 text-cyan-400 group-hover:scale-110 transition-transform">
                <QrCode className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">Scan Check-in</span>
            </Link>
            <Link href="/dashboard/payments" className="flex flex-col items-center justify-center p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all gap-2 group">
              <div className="p-2 rounded-full bg-emerald-400/10 text-emerald-400 group-hover:scale-110 transition-transform">
                <IndianRupee className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">Record Payment</span>
            </Link>
            <Link href="/dashboard/trainers" className="flex flex-col items-center justify-center p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all gap-2 group">
              <div className="p-2 rounded-full bg-orange-400/10 text-orange-400 group-hover:scale-110 transition-transform">
                <Calendar className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">Book Trainer</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
