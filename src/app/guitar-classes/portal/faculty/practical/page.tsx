"use client"

import { motion } from "framer-motion"
import { Save } from "lucide-react"

export default function PracticalEvaluation() {
  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Practical Evaluation</h1>
        <p className="text-roan-slate mt-1">Skill-based scoring for practical examinations.</p>
      </motion.div>

      <div className="glass rounded-2xl p-6 mt-8">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-roan-border">
                {["Student", "Technique (25)", "Expression (25)", "Stage Presence (25)", "Overall (25)", "Total (100)"].map((h) => (
                  <th key={h} className="text-left text-xs text-roan-slate font-medium uppercase tracking-wider px-3 py-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Arjun Mehta", scores: ["21", "22", "20", "23", "86"] },
                { name: "Priya Sharma", scores: ["18", "20", "19", "21", "78"] },
                { name: "Rahul Verma", scores: ["23", "24", "22", "24", "93"] },
              ].map((student) => (
                <tr key={student.name} className="border-b border-roan-border/50 last:border-0">
                  <td className="px-3 py-3 text-sm text-roan-cream">{student.name}</td>
                  {student.scores.map((s, j) => (
                    <td key={j} className="px-3 py-3">
                      {j < 4 ? (
                        <input type="number" defaultValue={s} className="w-16 px-2 py-1.5 bg-white/5 border border-roan-border rounded-lg text-sm text-roan-cream focus:outline-none focus:border-roan-gold/50" />
                      ) : (
                        <span className="text-sm font-medium text-roan-cream">{s}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex gap-3">
          <button className="px-6 py-3 bg-roan-gold text-roan-navy font-semibold rounded-xl hover:bg-roan-gold-light transition-all flex items-center gap-2">
            <Save size={16} /> Save Evaluations
          </button>
          <button className="px-6 py-3 text-roan-cream border border-roan-border rounded-xl hover:bg-white/5 transition-all">
            Add Remarks
          </button>
        </div>
      </div>
    </div>
  )
}
