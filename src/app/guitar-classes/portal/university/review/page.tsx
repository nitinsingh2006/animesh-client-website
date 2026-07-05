"use client"

import { motion } from "framer-motion"
import { CheckCircle, XCircle, FileText } from "lucide-react"

const applications = [
  {
    name: "Arjun Mehta",
    enrollment: "ROAN-GC-2026-0001",
    course: "Advanced Guitar",
    mode: "Online",
    status: "Pending",
  },
  {
    name: "Priya Sharma",
    enrollment: "ROAN-GC-2026-0002",
    course: "Intermediate Guitar",
    mode: "Offline",
    status: "Pending",
  },
  {
    name: "Rahul Verma",
    enrollment: "ROAN-GC-2026-0003",
    course: "Beginner Guitar",
    mode: "Online",
    status: "Pending",
  },
]

export default function ReviewApplications() {
  return (
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Review Applications</h1>
        <p className="text-roan-slate mt-1">Review institute-forwarded applications.</p>
      </motion.div>

      <div className="glass rounded-2xl overflow-hidden mt-8">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-roan-border">
                {[
                  "Student",
                  "Enrollment",
                  "Course",
                  "Exam Mode",
                  "Institute Remarks",
                  "Action",
                ].map((h) => (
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
              {applications.map((app) => (
                <tr key={app.enrollment} className="border-b border-roan-border/50 last:border-0">
                  <td className="px-4 py-4 text-sm text-roan-cream">{app.name}</td>
                  <td className="px-4 py-4 text-sm text-roan-slate">{app.enrollment}</td>
                  <td className="px-4 py-4 text-sm text-roan-cream">{app.course}</td>
                  <td className="px-4 py-4">
                    <span className="text-sm text-roan-gold">{app.mode}</span>
                  </td>
                  <td className="px-4 py-4">
                    <button className="text-sm text-roan-gold hover:underline flex items-center gap-1">
                      <FileText size={14} /> View
                    </button>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex gap-2">
                      <button className="p-2 rounded-lg bg-emerald-400/10 text-emerald-400 hover:bg-emerald-400/20 transition-all">
                        <CheckCircle size={16} />
                      </button>
                      <button className="p-2 rounded-lg bg-red-400/10 text-red-400 hover:bg-red-400/20 transition-all">
                        <XCircle size={16} />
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
