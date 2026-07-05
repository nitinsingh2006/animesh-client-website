"use client"

import { motion } from "framer-motion"
import { Save } from "lucide-react"

export default function Assessments() {
  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Internal Assessment</h1>
        <p className="text-roan-slate mt-1">Enter marks and evaluate student performance.</p>
      </motion.div>

      <div className="glass rounded-2xl p-6 mt-8">
        <div className="flex gap-4 mb-6">
          <select className="flex-1 px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-slate focus:outline-none focus:border-roan-gold/50">
            <option>Select Subject</option>
            <option>Guitar Performance Theory</option>
            <option>Music Theory</option>
          </select>
          <select className="flex-1 px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-slate focus:outline-none focus:border-roan-gold/50">
            <option>Select Batch</option>
            <option>Batch A</option>
            <option>Batch B</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-roan-border">
                {["Student", "Mid Term (30)", "Internal (20)", "Final (50)", "Total"].map((h) => (
                  <th
                    key={h}
                    className="text-left text-xs text-roan-slate font-medium uppercase tracking-wider px-3 py-3"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Arjun Mehta", marks: ["24", "16", "42", "82"] },
                { name: "Priya Sharma", marks: ["20", "14", "38", "72"] },
                { name: "Rahul Verma", marks: ["26", "18", "45", "89"] },
                { name: "Sneha Patel", marks: ["18", "12", "35", "65"] },
              ].map((student) => (
                <tr key={student.name} className="border-b border-roan-border/50 last:border-0">
                  <td className="px-3 py-3 text-sm text-roan-cream">{student.name}</td>
                  {student.marks.map((m, j) => (
                    <td key={j} className="px-3 py-3">
                      {j < 3 ? (
                        <input
                          type="number"
                          defaultValue={m}
                          className="w-20 px-3 py-1.5 bg-white/5 border border-roan-border rounded-lg text-sm text-roan-cream focus:outline-none focus:border-roan-gold/50"
                        />
                      ) : (
                        <span className="text-sm font-medium text-roan-cream">{m}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button className="mt-6 px-6 py-3 bg-roan-gold text-roan-navy font-semibold rounded-xl hover:bg-roan-gold-light transition-all flex items-center gap-2">
          <Save size={16} /> Save Assessments
        </button>
      </div>
    </div>
  )
}
