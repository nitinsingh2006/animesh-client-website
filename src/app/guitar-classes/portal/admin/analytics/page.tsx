"use client"

import { motion } from "framer-motion"
import { BarChart3, TrendingUp, Users, Award } from "lucide-react"

export default function Analytics() {
  return (
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Analytics</h1>
        <p className="text-roan-slate mt-1">Organization-wide analytics and insights.</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {[
          { label: "Total Enrollments", value: "156", change: "+12%", icon: Users },
          { label: "Pass Percentage", value: "94%", change: "+2%", icon: Award },
          { label: "Active Students", value: "120", change: "+8%", icon: TrendingUp },
          { label: "Revenue (FY)", value: "₹24.5L", change: "+15%", icon: BarChart3 },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <stat.icon size={20} className="text-roan-gold" />
              <span className="text-xs text-emerald-400">{stat.change}</span>
            </div>
            <div className="text-2xl font-display font-bold text-roan-cream">{stat.value}</div>
            <div className="text-sm text-roan-slate mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div className="glass rounded-2xl p-6">
            <h3 className="font-semibold text-roan-cream mb-4">Enrollments by Course</h3>
            <div className="space-y-4">
              {[
                { course: "Advanced Guitar", count: 45, percentage: 70 },
                { course: "Intermediate Guitar", count: 38, percentage: 55 },
                { course: "Beginner Guitar", count: 52, percentage: 80 },
                { course: "Electric Guitar", count: 21, percentage: 35 },
              ].map((item) => (
                <div key={item.course}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-roan-cream">{item.course}</span>
                    <span className="text-roan-slate">{item.count} students</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-roan-gold to-roan-gold-light rounded-full transition-all" style={{ width: `${item.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <div className="glass rounded-2xl p-6">
            <h3 className="font-semibold text-roan-cream mb-4">Pass Percentage Trend</h3>
            <div className="space-y-4">
              {[
                { year: "2024", rate: 88, color: "from-roan-gold/60 to-roan-gold/20" },
                { year: "2025", rate: 92, color: "from-roan-gold to-roan-gold/60" },
                { year: "2026", rate: 94, color: "from-roan-gold to-roan-gold-light" },
              ].map((item) => (
                <div key={item.year}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-roan-cream">Session {item.year}</span>
                    <span className="text-roan-gold">{item.rate}%</span>
                  </div>
                  <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${item.color} rounded-full`} style={{ width: `${item.rate}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
