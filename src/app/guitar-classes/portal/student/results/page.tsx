"use client"

import { motion } from "framer-motion"
import { Award, Download, TrendingUp } from "lucide-react"

const results = [
  { semester: "Semester 1", subjects: [
    { name: "Guitar Performance Theory", marks: 85, total: 100, grade: "A" },
    { name: "Music Theory Advanced", marks: 78, total: 100, grade: "B+" },
    { name: "Ear Training", marks: 92, total: 100, grade: "A+" },
    { name: "Stage Performance", marks: 88, total: 100, grade: "A" },
  ]},
]

export default function Results() {
  return (
    <div className="max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Results</h1>
        <p className="text-roan-slate mt-1">View your semester-wise results.</p>
      </motion.div>

      {results.map((sem) => (
        <motion.div
          key={sem.semester}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6 mt-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-roan-cream">{sem.semester}</h3>
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp size={16} className="text-emerald-400" />
              <span className="text-emerald-400 font-medium">85.75%</span>
            </div>
          </div>

          <div className="space-y-3">
            {sem.subjects.map((sub) => (
              <div key={sub.name} className="flex items-center gap-4 p-3 rounded-xl bg-white/5">
                <Award size={18} className="text-roan-gold" />
                <div className="flex-1">
                  <div className="text-sm text-roan-cream">{sub.name}</div>
                  <div className="text-xs text-roan-slate">{sub.marks}/{sub.total}</div>
                </div>
                <div className="text-lg font-bold text-gradient">{sub.grade}</div>
              </div>
            ))}
          </div>

          <button className="mt-4 px-4 py-2 text-sm text-roan-gold border border-roan-gold/20 rounded-xl hover:bg-roan-gold/10 transition-all flex items-center gap-2">
            <Download size={14} /> Download Result
          </button>
        </motion.div>
      ))}
    </div>
  )
}
