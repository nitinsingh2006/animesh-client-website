"use client"

import { useSession } from "next-auth/react"
import { motion } from "framer-motion"
import { BookOpen, FileText, Award, Bell, ChevronRight, Clock, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"

const quickActions = [
  { label: "Register for Courses", href: "/guitar-classes/portal/student/courses", icon: BookOpen, color: "text-roan-gold", bg: "bg-roan-gold/10" },
  { label: "Fill Exam Form", href: "/guitar-classes/portal/student/exams", icon: FileText, color: "text-blue-400", bg: "bg-blue-400/10" },
  { label: "View Results", href: "/guitar-classes/portal/student/results", icon: Award, color: "text-emerald-400", bg: "bg-emerald-400/10" },
  { label: "Notifications", href: "/guitar-classes/portal/student/notifications", icon: Bell, color: "text-purple-400", bg: "bg-purple-400/10" },
]

const recentUpdates = [
  { title: "Semester 1 Exam Schedule Released", date: "2 hours ago", type: "exam" },
  { title: "Fee Payment Deadline Extended", date: "1 day ago", type: "fee" },
  { title: "Annual Concert Auditions Open", date: "3 days ago", type: "event" },
]

export default function StudentDashboard() {
  const { data: session } = useSession()

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">
          Welcome back, {session?.user?.name || "Student"}
        </h1>
        <p className="text-roan-slate mt-1">Here's your academic overview.</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {[
          { label: "Enrolled Courses", value: "3", icon: BookOpen },
          { label: "Upcoming Exams", value: "2", icon: FileText },
          { label: "Certificates", value: "1", icon: Award },
          { label: "Notifications", value: "5", icon: Bell },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <stat.icon size={20} className="text-roan-gold" />
            </div>
            <div className="text-2xl font-display font-bold text-roan-cream">{stat.value}</div>
            <div className="text-sm text-roan-slate mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-10"
      >
        <h2 className="text-lg font-semibold text-roan-cream mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="glass rounded-xl p-5 flex items-center gap-4 group hover:border-roan-gold/30 transition-all"
            >
              <div className={`w-12 h-12 rounded-xl ${action.bg} flex items-center justify-center`}>
                <action.icon size={22} className={action.color} />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-roan-cream">{action.label}</div>
              </div>
              <ChevronRight size={16} className="text-roan-slate group-hover:text-roan-gold transition-colors" />
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Recent Updates */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-10"
      >
        <h2 className="text-lg font-semibold text-roan-cream mb-4">Recent Updates</h2>
        <div className="glass rounded-xl divide-y divide-roan-border">
          {recentUpdates.map((update, i) => (
            <div key={i} className="p-4 flex items-start gap-3">
              {update.type === "exam" ? <Clock size={16} className="text-roan-gold mt-0.5" /> :
               update.type === "fee" ? <AlertCircle size={16} className="text-red-400 mt-0.5" /> :
               <CheckCircle size={16} className="text-emerald-400 mt-0.5" />}
              <div className="flex-1">
                <div className="text-sm text-roan-cream">{update.title}</div>
                <div className="text-xs text-roan-slate mt-1">{update.date}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Exam Status Tracker */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-10"
      >
        <h2 className="text-lg font-semibold text-roan-cream mb-4">Examination Status</h2>
        <div className="glass rounded-xl p-6">
          <div className="flex items-center justify-between">
            {["Applied", "Institute Verified", "University Approved", "Result Declared"].map((step, i) => (
              <div key={step} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                    i <= 1 ? "bg-roan-gold text-roan-navy" : "bg-white/10 text-roan-slate"
                  }`}>
                    {i + 1}
                  </div>
                  <div className="text-xs text-roan-slate mt-2 text-center max-w-[80px]">{step}</div>
                </div>
                {i < 3 && <div className={`w-12 sm:w-20 h-0.5 mx-2 ${i < 1 ? "bg-roan-gold" : "bg-white/10"}`} />}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
