"use client"

import { motion } from "framer-motion"
import { RefreshCw, Download, CheckCircle, Clock } from "lucide-react"

const backups = [
  { name: "Full Database Backup", size: "256 MB", date: "02 Jul 2026, 03:00 AM", type: "Automated", status: "Completed" },
  { name: "Weekly Backup", size: "245 MB", date: "25 Jun 2026, 03:00 AM", type: "Automated", status: "Completed" },
  { name: "Pre-Migration Snapshot", size: "240 MB", date: "20 Jun 2026, 10:00 AM", type: "Manual", status: "Completed" },
  { name: "Daily Backup", size: "258 MB", date: "01 Jul 2026, 03:00 AM", type: "Automated", status: "Completed" },
]

export default function Backups() {
  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold text-roan-cream">System Backups</h1>
            <p className="text-roan-slate mt-1">Manage and monitor system backups.</p>
          </div>
          <button className="px-4 py-2.5 bg-roan-gold text-roan-navy font-medium rounded-xl hover:bg-roan-gold-light transition-all flex items-center gap-2">
            <RefreshCw size={16} /> Backup Now
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
        {[
          { label: "Last Backup", value: "3:00 AM Today", icon: Clock, color: "text-emerald-400" },
          { label: "Total Backups", value: "48", icon: CheckCircle, color: "text-roan-gold" },
          { label: "Storage Used", value: "2.3 GB", icon: Download, color: "text-blue-400" },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-5">
            <stat.icon size={20} className={`${stat.color} mb-3`} />
            <div className="text-2xl font-display font-bold text-roan-cream">{stat.value}</div>
            <div className="text-sm text-roan-slate mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="glass rounded-2xl p-6 mt-8">
        <h3 className="font-semibold text-roan-cream mb-4">Backup History</h3>
        <div className="space-y-4">
          {backups.map((backup, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between p-4 rounded-xl bg-white/5"
            >
              <div className="flex items-center gap-3">
                <CheckCircle size={18} className="text-emerald-400" />
                <div>
                  <div className="text-sm font-medium text-roan-cream">{backup.name}</div>
                  <div className="text-xs text-roan-slate">{backup.date} • {backup.size} • {backup.type}</div>
                </div>
              </div>
              <button className="px-3 py-1.5 text-xs text-roan-gold border border-roan-gold/20 rounded-lg hover:bg-roan-gold/10 transition-all flex items-center gap-1">
                <Download size={12} /> Download
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
