"use client"

import { motion } from "framer-motion"
import { Files, ThumbsUp, Award, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function UniversityDashboard() {
  return (
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">University Portal</h1>
        <p className="text-roan-slate mt-1">Review and approve applications forwarded by the institute.</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {[
          { label: "Pending Review", value: "8", icon: Files },
          { label: "Awaiting Approval", value: "5", icon: ThumbsUp },
          { label: "Results Pending", value: "3", icon: Award },
          { label: "Completed Today", value: "2", icon: CheckCircle },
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
          { label: "Review Applications", href: "/guitar-classes/portal/university/review", icon: Files, desc: "View institute-forwarded applications" },
          { label: "Approve Results", href: "/guitar-classes/portal/university/results", icon: Award, desc: "Publish results after review" },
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
