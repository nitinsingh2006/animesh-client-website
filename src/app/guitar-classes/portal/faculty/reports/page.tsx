"use client"

import { motion } from "framer-motion"
import { Download, FileSpreadsheet, FileText } from "lucide-react"

export default function FacultyReports() {
  return (
    <div className="max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Reports</h1>
        <p className="text-roan-slate mt-1">Generate and export performance and attendance reports.</p>
      </motion.div>

      <div className="grid gap-4 mt-8">
        {[
          { title: "Performance Report - Batch A", type: "PDF", size: "2.4 MB", icon: FileText },
          { title: "Attendance Summary - July 2026", type: "Excel", size: "1.1 MB", icon: FileSpreadsheet },
          { title: "Practical Evaluation Scores", type: "PDF", size: "1.8 MB", icon: FileText },
          { title: "Semester Progress Report", type: "Excel", size: "3.2 MB", icon: FileSpreadsheet },
        ].map((report, i) => (
          <motion.div
            key={report.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-4 flex items-center gap-4"
          >
            <report.icon size={22} className="text-roan-gold" />
            <div className="flex-1">
              <div className="text-sm font-medium text-roan-cream">{report.title}</div>
              <div className="text-xs text-roan-slate">{report.type} • {report.size}</div>
            </div>
            <button className="px-4 py-2 text-sm text-roan-gold border border-roan-gold/20 rounded-xl hover:bg-roan-gold/10 transition-all flex items-center gap-2">
              <Download size={14} /> Download
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
