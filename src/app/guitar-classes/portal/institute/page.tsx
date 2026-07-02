"use client"

import { motion } from "framer-motion"
import { UserCheck, DollarSign, Settings, University, CheckSquare } from "lucide-react"
import Link from "next/link"

export default function InstituteDashboard() {
  return (
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Institute Portal</h1>
        <p className="text-roan-slate mt-1">Verify and manage student records before university forwarding.</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {[
          { label: "Pending Verifications", value: "12", icon: UserCheck },
          { label: "Fee Pending", value: "5", icon: DollarSign },
          { label: "To Forward", value: "8", icon: University },
          { label: "Approved Today", value: "3", icon: CheckSquare },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-5">
            <stat.icon size={20} className="text-roan-gold mb-3" />
            <div className="text-2xl font-display font-bold text-roan-cream">{stat.value}</div>
            <div className="text-sm text-roan-slate mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
        {[
          { label: "Verify Students", href: "/guitar-classes/portal/institute/verify", icon: UserCheck, desc: "Cross-check student registration data" },
          { label: "Fee Status", href: "/guitar-classes/portal/institute/fees", icon: DollarSign, desc: "Mark fees cleared/pending" },
          { label: "Exam Mode", href: "/guitar-classes/portal/institute/exam-mode", icon: Settings, desc: "Set online/offline per student" },
          { label: "Forward to University", href: "/guitar-classes/portal/institute/forward", icon: University, desc: "Forward approved applications" },
        ].map((item, i) => (
          <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 + 0.3 }}>
            <Link href={item.href} className="glass rounded-xl p-5 block h-full group hover:border-roan-gold/30 transition-all">
              <item.icon size={22} className="text-roan-gold mb-3" />
              <h3 className="font-semibold text-roan-cream">{item.label}</h3>
              <p className="text-sm text-roan-slate mt-1">{item.desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
