"use client"

import { motion } from "framer-motion"
import { Calendar, Check, X, Minus } from "lucide-react"

const students = [
  { name: "Arjun Mehta", present: true },
  { name: "Priya Sharma", present: true },
  { name: "Rahul Verma", present: false },
  { name: "Sneha Patel", present: true },
  { name: "Vikram Singh", present: false },
  { name: "Neha Gupta", present: true },
]

export default function Attendance() {
  return (
    <div className="max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Attendance</h1>
        <p className="text-roan-slate mt-1">Mark attendance for your classes.</p>
      </motion.div>

      <div className="flex items-center gap-4 mt-8 mb-6">
        <div className="flex items-center gap-2">
          <Calendar size={18} className="text-roan-gold" />
          <span className="text-sm text-roan-cream">Today</span>
        </div>
        <select className="px-4 py-2 bg-white/5 border border-roan-border rounded-xl text-sm text-roan-slate focus:outline-none focus:border-roan-gold/50">
          <option>Batch A</option>
          <option>Batch B</option>
        </select>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-roan-border flex items-center justify-between">
          <span className="text-sm font-medium text-roan-cream">Guitar Performance Theory - Batch A</span>
          <span className="text-sm text-roan-slate">4/6 Present</span>
        </div>
        <div className="divide-y divide-roan-border/50">
          {students.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-roan-gold/20 flex items-center justify-center">
                  <span className="text-xs font-bold text-roan-gold">{s.name.charAt(0)}</span>
                </div>
                <span className="text-sm text-roan-cream">{s.name}</span>
              </div>
              <div className="flex gap-2">
                {[
                  { label: "Present", icon: Check, color: "text-emerald-400", active: s.present },
                  { label: "Absent", icon: X, color: "text-red-400", active: !s.present },
                  { label: "Leave", icon: Minus, color: "text-amber-400", active: false },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    className={`p-2 rounded-lg transition-all ${
                      opt.active
                        ? `${opt.color} bg-${opt.color.split("-")[0]}-400/10`
                        : "text-roan-slate hover:bg-white/5"
                    }`}
                  >
                    <opt.icon size={16} />
                  </button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <button className="mt-6 px-6 py-3 bg-roan-gold text-roan-navy font-semibold rounded-xl hover:bg-roan-gold-light transition-all">
        Save Attendance
      </button>
    </div>
  )
}
