"use client"

import { motion } from "framer-motion"
import { GraduationCap, Download, CheckCircle } from "lucide-react"

const certificates = [
  { name: "Advanced Guitar Completion", type: "Course Completion", date: "15 Dec 2026", id: "ROAN-CERT-2026-0001", status: "Available" },
  { name: "Merit Certificate", type: "Merit", date: "15 Dec 2026", id: "ROAN-CERT-2026-0002", status: "Pending" },
]

export default function Certificates() {
  return (
    <div className="max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Certificates</h1>
        <p className="text-roan-slate mt-1">Download your certificates once issued.</p>
      </motion.div>

      <div className="grid gap-4 mt-8">
        {certificates.map((cert, i) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-5 flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-roan-gold/10 flex items-center justify-center">
              <GraduationCap size={22} className="text-roan-gold" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-roan-cream">{cert.name}</h3>
              <div className="text-sm text-roan-slate">{cert.type} • {cert.date}</div>
              <div className="text-xs text-roan-slate mt-0.5">ID: {cert.id}</div>
            </div>
            {cert.status === "Available" ? (
              <button className="px-4 py-2 text-sm bg-roan-gold text-roan-navy rounded-xl hover:bg-roan-gold-light transition-all flex items-center gap-2">
                <Download size={14} /> Download
              </button>
            ) : (
              <span className="text-sm text-amber-400 flex items-center gap-1">
                <CheckCircle size={14} /> Pending
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
