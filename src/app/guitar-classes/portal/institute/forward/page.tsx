"use client"

import { motion } from "framer-motion"
import { Send } from "lucide-react"
import { useState } from "react"

const applications = [
  {
    name: "Arjun Mehta",
    enrollment: "ROAN-GC-2026-0001",
    course: "Advanced Guitar",
    verified: true,
    fee: true,
  },
  {
    name: "Priya Sharma",
    enrollment: "ROAN-GC-2026-0002",
    course: "Intermediate Guitar",
    verified: true,
    fee: true,
  },
  {
    name: "Rahul Verma",
    enrollment: "ROAN-GC-2026-0003",
    course: "Beginner Guitar",
    verified: true,
    fee: false,
  },
  {
    name: "Sneha Patel",
    enrollment: "ROAN-GC-2026-0004",
    course: "Advanced Guitar",
    verified: false,
    fee: true,
  },
]

export default function ForwardToUniversity() {
  const [selected, setSelected] = useState<string[]>([])

  const toggle = (enrollment: string) => {
    setSelected((prev) =>
      prev.includes(enrollment) ? prev.filter((s) => s !== enrollment) : [...prev, enrollment],
    )
  }

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Forward to University</h1>
        <p className="text-roan-slate mt-1">
          Forward verified applications to the University portal.
        </p>
      </motion.div>

      <div className="glass rounded-2xl overflow-hidden mt-8">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-roan-border">
                <th className="w-10 px-4 py-4"></th>
                {["Student", "Enrollment", "Course", "Verified", "Fee", "Status"].map((h) => (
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
                  <td className="px-4 py-4">
                    <input
                      type="checkbox"
                      checked={selected.includes(app.enrollment)}
                      onChange={() => toggle(app.enrollment)}
                      disabled={!app.verified || !app.fee}
                      className="rounded border-roan-border text-roan-gold focus:ring-roan-gold"
                    />
                  </td>
                  <td className="px-4 py-4 text-sm text-roan-cream">{app.name}</td>
                  <td className="px-4 py-4 text-sm text-roan-slate">{app.enrollment}</td>
                  <td className="px-4 py-4 text-sm text-roan-cream">{app.course}</td>
                  <td className="px-4 py-4">
                    <span className={app.verified ? "text-emerald-400" : "text-red-400"}>
                      {app.verified ? "Yes" : "No"}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className={app.fee ? "text-emerald-400" : "text-red-400"}>
                      {app.fee ? "Cleared" : "Pending"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <span className="text-sm text-roan-slate">{selected.length} application(s) selected</span>
        <button
          disabled={selected.length === 0}
          className="px-6 py-3 bg-roan-gold text-roan-navy font-semibold rounded-xl hover:bg-roan-gold-light transition-all disabled:opacity-50 flex items-center gap-2"
        >
          <Send size={16} /> Forward Selected
        </button>
      </div>
    </div>
  )
}
