"use client"

import { motion } from "framer-motion"
import { ThumbsUp, Download } from "lucide-react"

export default function ApproveResults() {
  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Approve Results</h1>
        <p className="text-roan-slate mt-1">Review and publish examination results.</p>
      </motion.div>

      <div className="glass rounded-2xl p-6 mt-8">
        <div className="flex gap-4 mb-6">
          <select className="flex-1 px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-slate focus:outline-none focus:border-roan-gold/50">
            <option>Semester 1 - Advanced Guitar</option>
            <option>Semester 1 - Intermediate Guitar</option>
            <option>Semester 1 - Beginner Guitar</option>
          </select>
          <button className="px-4 py-3 text-roan-gold border border-roan-gold/20 rounded-xl hover:bg-roan-gold/10 transition-all flex items-center gap-2">
            <Download size={16} /> Export
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-roan-border">
                {["Student", "Subject 1", "Subject 2", "Subject 3", "Total", "Grade", "Status", "Action"].map((h) => (
                  <th key={h} className="text-left text-xs text-roan-slate font-medium uppercase tracking-wider px-3 py-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Arjun Mehta", marks: ["85", "78", "92", "255/300", "A", "Pass"] },
                { name: "Priya Sharma", marks: ["72", "68", "80", "220/300", "B+", "Pass"] },
                { name: "Rahul Verma", marks: ["90", "88", "95", "273/300", "A+", "Pass"] },
              ].map((student) => (
                <tr key={student.name} className="border-b border-roan-border/50 last:border-0">
                  <td className="px-3 py-3 text-sm text-roan-cream">{student.name}</td>
                  {student.marks.map((m, j) => (
                    <td key={j} className="px-3 py-3 text-sm" style={{ color: j === 4 ? "#C8A84E" : "#8892B0" }}>{m}</td>
                  ))}
                  <td className="px-3 py-3">
                    <span className="text-sm text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">{student.marks[5]}</span>
                  </td>
                  <td className="px-3 py-3">
                    <button className="text-sm text-roan-gold hover:underline flex items-center gap-1">
                      <ThumbsUp size={14} /> Approve
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
