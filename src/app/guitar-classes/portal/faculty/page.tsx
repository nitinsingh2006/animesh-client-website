"use client"

import { motion } from "framer-motion"
import { Users, PenTool, CalendarCheck, FileSpreadsheet } from "lucide-react"
import Link from "next/link"

export default function FacultyDashboard() {
  return (
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Faculty Dashboard</h1>
        <p className="text-roan-slate mt-1">Manage students, assessments, and attendance.</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {[
          { label: "Assigned Students", value: "24", icon: Users },
          { label: "Pending Assessments", value: "8", icon: PenTool },
          { label: "Today's Attendance", value: "18/24", icon: CalendarCheck },
          { label: "Reports Due", value: "3", icon: FileSpreadsheet },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-5"
          >
            <stat.icon size={20} className="text-roan-gold mb-3" />
            <div className="text-2xl font-display font-bold text-roan-cream">{stat.value}</div>
            <div className="text-sm text-roan-slate mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {[
          {
            label: "Student List",
            href: "/guitar-classes/portal/faculty/students",
            icon: Users,
            desc: "View & manage assigned students",
          },
          {
            label: "Assessments",
            href: "/guitar-classes/portal/faculty/assessments",
            icon: PenTool,
            desc: "Internal assessment entry",
          },
          {
            label: "Attendance",
            href: "/guitar-classes/portal/faculty/attendance",
            icon: CalendarCheck,
            desc: "Mark & view attendance",
          },
          {
            label: "Reports",
            href: "/guitar-classes/portal/faculty/reports",
            icon: FileSpreadsheet,
            desc: "Export performance reports",
          },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 + 0.3 }}
          >
            <Link
              href={item.href}
              className="glass rounded-xl p-5 block h-full group hover:border-roan-gold/30 transition-all"
            >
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
