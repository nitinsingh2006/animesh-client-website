"use client"

import { motion } from "framer-motion"
import { Save } from "lucide-react"
import { useState } from "react"

const students = [
  { name: "Arjun Mehta", enrollment: "ROAN-GC-2026-0001" },
  { name: "Priya Sharma", enrollment: "ROAN-GC-2026-0002" },
  { name: "Rahul Verma", enrollment: "ROAN-GC-2026-0003" },
]

export default function ExamMode() {
  const [modes, setModes] = useState<Record<string, string>>({})

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Examination Mode</h1>
        <p className="text-roan-slate mt-1">Recommend Online or Offline mode per student.</p>
      </motion.div>

      <div className="glass rounded-2xl p-6 mt-8">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-roan-border">
                {["Student", "Enrollment", "Exam Mode"].map((h) => (
                  <th key={h} className="text-left text-xs text-roan-slate font-medium uppercase tracking-wider px-4 py-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.enrollment} className="border-b border-roan-border/50 last:border-0">
                  <td className="px-4 py-4 text-sm text-roan-cream">{s.name}</td>
                  <td className="px-4 py-4 text-sm text-roan-slate">{s.enrollment}</td>
                  <td className="px-4 py-4">
                    <div className="flex gap-3">
                      {["Online", "Offline"].map((mode) => (
                        <button
                          key={mode}
                          onClick={() => setModes({ ...modes, [s.enrollment]: mode })}
                          className={`px-4 py-2 text-sm rounded-lg transition-all ${
                            modes[s.enrollment] === mode
                              ? "bg-roan-gold text-roan-navy"
                              : "bg-white/5 text-roan-slate hover:bg-white/10"
                          }`}
                        >{mode}</button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button className="mt-6 px-6 py-3 bg-roan-gold text-roan-navy font-semibold rounded-xl hover:bg-roan-gold-light transition-all flex items-center gap-2">
          <Save size={16} /> Save Recommendations
        </button>
      </div>
    </div>
  )
}
