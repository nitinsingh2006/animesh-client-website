"use client"

import { motion } from "framer-motion"
import { Bell, Megaphone, CalendarCheck, AlertTriangle } from "lucide-react"

const notifications = [
  { title: "Fee Payment Due", category: "Fee", date: "2 days ago", desc: "Your semester fee payment is due by 20th July.", icon: AlertTriangle, color: "text-red-400" },
  { title: "Exam Schedule Updated", category: "Exam", date: "5 days ago", desc: "Semester 1 exam schedule has been updated.", icon: CalendarCheck, color: "text-roan-gold" },
  { title: "Annual Concert Auditions", category: "Event", date: "1 week ago", desc: "Register for annual concert auditions.", icon: Megaphone, color: "text-blue-400" },
  { title: "Holiday Notice", category: "General", date: "2 weeks ago", desc: "Academy closed on 15th August.", icon: Bell, color: "text-purple-400" },
]

export default function StudentNotifications() {
  return (
    <div className="max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Notifications</h1>
        <p className="text-roan-slate mt-1">Stay updated with the latest announcements.</p>
      </motion.div>

      <div className="space-y-3 mt-8">
        {notifications.map((n, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-4 flex items-start gap-4"
          >
            <n.icon size={18} className={`${n.color} mt-0.5`} />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-roan-cream">{n.title}</span>
                <span className="text-xs text-roan-slate">{n.date}</span>
              </div>
              <p className="text-sm text-roan-slate mt-1">{n.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
