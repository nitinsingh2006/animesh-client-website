"use client"

import { motion } from "framer-motion"
import { Download, AlertCircle } from "lucide-react"

export default function AdmitCard() {
  return (
    <div className="max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Admit Card</h1>
        <p className="text-roan-slate mt-1">Download your admit card once eligible.</p>
      </motion.div>

      <div className="glass rounded-2xl p-8 mt-8">
        <div className="flex items-start gap-3 mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <AlertCircle size={18} className="text-emerald-400 mt-0.5" />
          <div>
            <div className="text-sm font-medium text-emerald-400">Eligible for Examination</div>
            <div className="text-xs text-roan-slate mt-1">
              All requirements met. You can download your admit card.
            </div>
          </div>
        </div>

        <div className="border border-roan-border rounded-xl p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-roan-gold to-roan-gold-dark flex items-center justify-center">
              <span className="text-xl font-bold text-roan-navy">R</span>
            </div>
            <div>
              <h3 className="font-display font-bold text-roan-cream text-lg">
                ROAN Guitar Academy
              </h3>
              <p className="text-sm text-roan-slate">End Semester Examination - July 2026</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {[
              ["Student Name", "John Doe"],
              ["Enrollment No", "ROAN-GC-2026-0001"],
              ["Course", "Advanced Guitar"],
              ["Semester", "Semester 1"],
              ["Exam Date", "15 July 2026"],
              ["Venue", "ROAN Campus"],
            ].map(([label, value]) => (
              <div key={label}>
                <span className="text-roan-slate">{label}:</span>
                <span className="text-roan-cream ml-2 font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <button className="w-full px-6 py-3 bg-roan-gold text-roan-navy font-semibold rounded-xl hover:bg-roan-gold-light transition-all flex items-center justify-center gap-2">
          <Download size={18} />
          Download Admit Card
        </button>
      </div>
    </div>
  )
}
