"use client"

import { motion } from "framer-motion"

const steps = [
  { label: "Application Submitted", date: "01 Jul 2026", status: "completed" },
  { label: "Institute Verification", date: "05 Jul 2026", status: "completed" },
  { label: "University Approval", date: "Pending", status: "current" },
  { label: "Result Declared", date: "TBD", status: "upcoming" },
]

export default function ExamStatus() {
  return (
    <div className="max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Examination Status</h1>
        <p className="text-roan-slate mt-1">Track your examination application progress.</p>
      </motion.div>

      <div className="glass rounded-2xl p-8 mt-8">
        <div className="relative">
          {steps.map((step, i) => (
            <div key={step.label} className="flex items-start gap-4 pb-8 last:pb-0 relative">
              {i < steps.length - 1 && (
                <div className={`absolute left-[15px] top-8 w-0.5 h-full ${
                  step.status === "completed" ? "bg-roan-gold" : "bg-white/10"
                }`} />
              )}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                step.status === "completed" ? "bg-roan-gold text-roan-navy" :
                step.status === "current" ? "bg-roan-gold/20 text-roan-gold border-2 border-roan-gold" :
                "bg-white/10 text-roan-slate"
              }`}>
                {step.status === "completed" ? "✓" : i + 1}
              </div>
              <div className="flex-1 pt-1">
                <div className={`font-medium ${step.status === "upcoming" ? "text-roan-slate" : "text-roan-cream"}`}>
                  {step.label}
                </div>
                <div className="text-sm text-roan-slate mt-0.5">{step.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
