"use client"

import { motion } from "framer-motion"
import { CheckCircle, XCircle, Eye } from "lucide-react"

const pendingVerifications = [
  {
    name: "Rohit Kumar",
    enrollment: "ROAN-GC-2026-0010",
    course: "Advanced Guitar",
    docs: "3/3",
    status: "Pending",
  },
  {
    name: "Ananya Singh",
    enrollment: "ROAN-GC-2026-0011",
    course: "Intermediate Guitar",
    docs: "2/3",
    status: "Pending",
  },
  {
    name: "Amit Joshi",
    enrollment: "ROAN-GC-2026-0012",
    course: "Beginner Guitar",
    docs: "3/3",
    status: "Pending",
  },
]

export default function VerifyStudents() {
  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Verify Students</h1>
        <p className="text-roan-slate mt-1">Cross-check and verify student registration data.</p>
      </motion.div>

      <div className="glass rounded-2xl overflow-hidden mt-8">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-roan-border">
                {["Student", "Enrollment", "Course", "Documents", "Status", "Action"].map((h) => (
                  <th
                    key={h}
                    className="text-left text-xs text-roan-slate font-medium uppercase tracking-wider px-4 py-4"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pendingVerifications.map((s) => (
                <tr key={s.enrollment} className="border-b border-roan-border/50 last:border-0">
                  <td className="px-4 py-4 text-sm text-roan-cream">{s.name}</td>
                  <td className="px-4 py-4 text-sm text-roan-slate">{s.enrollment}</td>
                  <td className="px-4 py-4 text-sm text-roan-cream">{s.course}</td>
                  <td className="px-4 py-4 text-sm text-roan-slate">{s.docs}</td>
                  <td className="px-4 py-4">
                    <span className="text-sm text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full">
                      {s.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex gap-2">
                      <button className="p-2 rounded-lg bg-emerald-400/10 text-emerald-400 hover:bg-emerald-400/20 transition-all">
                        <CheckCircle size={16} />
                      </button>
                      <button className="p-2 rounded-lg bg-red-400/10 text-red-400 hover:bg-red-400/20 transition-all">
                        <XCircle size={16} />
                      </button>
                      <button className="p-2 rounded-lg bg-white/5 text-roan-slate hover:bg-white/10 transition-all">
                        <Eye size={16} />
                      </button>
                    </div>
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
