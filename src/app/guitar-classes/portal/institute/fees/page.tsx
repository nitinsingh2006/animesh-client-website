"use client"

import { motion } from "framer-motion"
import { CheckCircle } from "lucide-react"

const feeRecords = [
  {
    name: "Arjun Mehta",
    enrollment: "ROAN-GC-2026-0001",
    fee: "₹35,000",
    due: "20 Jul 2026",
    status: "Cleared",
  },
  {
    name: "Priya Sharma",
    enrollment: "ROAN-GC-2026-0002",
    fee: "₹20,000",
    due: "20 Jul 2026",
    status: "Pending",
  },
  {
    name: "Rahul Verma",
    enrollment: "ROAN-GC-2026-0003",
    fee: "₹15,000",
    due: "20 Jul 2026",
    status: "Cleared",
  },
  {
    name: "Sneha Patel",
    enrollment: "ROAN-GC-2026-0004",
    fee: "₹35,000",
    due: "20 Jul 2026",
    status: "Pending",
  },
  {
    name: "Vikram Singh",
    enrollment: "ROAN-GC-2026-0005",
    fee: "₹22,000",
    due: "20 Jul 2026",
    status: "Cleared",
  },
]

export default function FeeStatus() {
  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Fee Status</h1>
        <p className="text-roan-slate mt-1">Verify and manage fee records.</p>
      </motion.div>

      <div className="glass rounded-2xl overflow-hidden mt-8">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-roan-border">
                {["Student", "Enrollment", "Fee Amount", "Due Date", "Status", "Action"].map(
                  (h) => (
                    <th
                      key={h}
                      className="text-left text-xs text-roan-slate font-medium uppercase tracking-wider px-4 py-4"
                    >
                      {h}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {feeRecords.map((r) => (
                <tr key={r.enrollment} className="border-b border-roan-border/50 last:border-0">
                  <td className="px-4 py-4 text-sm text-roan-cream">{r.name}</td>
                  <td className="px-4 py-4 text-sm text-roan-slate">{r.enrollment}</td>
                  <td className="px-4 py-4 text-sm text-roan-cream">{r.fee}</td>
                  <td className="px-4 py-4 text-sm text-roan-slate">{r.due}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`text-sm px-3 py-1 rounded-full ${
                        r.status === "Cleared"
                          ? "text-emerald-400 bg-emerald-400/10"
                          : "text-amber-400 bg-amber-400/10"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <button className="text-sm text-roan-gold hover:underline flex items-center gap-1">
                      <CheckCircle size={14} />{" "}
                      {r.status === "Cleared" ? "Verified" : "Mark Cleared"}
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
