"use client"

import { motion } from "framer-motion"
import { Shield, Users, BarChart3, Activity, RefreshCw, Settings } from "lucide-react"
import Link from "next/link"

export default function AdminDashboard() {
  return (
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <Shield size={24} className="text-roan-gold" />
          <h1 className="text-2xl font-display font-bold text-roan-cream">Super Admin</h1>
        </div>
        <p className="text-roan-slate">Full system control and configuration.</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {[
          { label: "Total Users", value: "156", icon: Users },
          { label: "Active Sessions", value: "4", icon: Activity },
          { label: "Students", value: "120", icon: Users },
          { label: "Faculty & Staff", value: "36", icon: Users },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass rounded-xl p-5">
            <stat.icon size={20} className="text-roan-gold mb-3" />
            <div className="text-2xl font-display font-bold text-roan-cream">{stat.value}</div>
            <div className="text-sm text-roan-slate mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        {[
          { label: "User Management", href: "/guitar-classes/portal/admin/users", icon: Users, desc: "Create, edit, manage all users & roles" },
          { label: "Analytics", href: "/guitar-classes/portal/admin/analytics", icon: BarChart3, desc: "Org-wide analytics & reports" },
          { label: "Audit Logs", href: "/guitar-classes/portal/admin/audit", icon: Activity, desc: "Full traceability - who changed what" },
          { label: "Backups", href: "/guitar-classes/portal/admin/backups", icon: RefreshCw, desc: "Manual & scheduled backups" },
          { label: "Academic Sessions", href: "#", icon: Settings, desc: "Manage academic years & sessions" },
          { label: "Course Management", href: "#", icon: Settings, desc: "Full CRUD for courses & curriculum" },
        ].map((item, i) => (
          <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 + 0.3 }}>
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
