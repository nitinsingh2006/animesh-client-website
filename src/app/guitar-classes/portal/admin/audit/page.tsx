"use client"

import { motion } from "framer-motion"
import { Activity, Search } from "lucide-react"

const logs = [
  { user: "Admin User", action: "User Created", entity: "Faculty Account", details: "Created faculty account for John Doe", time: "2 min ago" },
  { user: "Ms. Komal Kriti", action: "Application Verified", entity: "Student Application", details: "Approved application of Arjun Mehta", time: "15 min ago" },
  { user: "Institute Portal", action: "Fee Status Updated", entity: "Fee Record", details: "Marked fee cleared for Priya Sharma", time: "1 hour ago" },
  { user: "Faculty User", action: "Attendance Marked", entity: "Attendance", details: "Marked attendance for Batch A", time: "2 hours ago" },
  { user: "System", action: "Backup Completed", entity: "Database", details: "Automated backup completed successfully", time: "3 hours ago" },
  { user: "Admin User", action: "Session Created", entity: "Academic Session", details: "Created 2026-27 academic session", time: "1 day ago" },
]

export default function AuditLogs() {
  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Audit Logs</h1>
        <p className="text-roan-slate mt-1">Full traceability — every change tracked.</p>
      </motion.div>

      <div className="relative mt-8 mb-6">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-roan-slate" />
        <input type="text" placeholder="Search audit logs..." className="w-full pl-12 pr-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50" />
      </div>

      <div className="space-y-3">
        {logs.map((log, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass rounded-xl p-4 flex items-start gap-4"
          >
            <Activity size={16} className="text-roan-gold mt-0.5" />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-roan-cream">{log.user}</span>
                <span className="text-xs text-roan-slate">{log.time}</span>
              </div>
              <div className="text-sm text-roan-gold mt-0.5">{log.action} — {log.entity}</div>
              <div className="text-xs text-roan-slate mt-0.5">{log.details}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
