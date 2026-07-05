"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { motion } from "framer-motion"
import {
  BookOpen,
  FileText,
  Award,
  Bell,
  ChevronRight,
  Clock,
  AlertCircle,
  Loader2,
} from "lucide-react"
import Link from "next/link"

interface DashboardData {
  enrolledCourses: number
  upcomingExams: number
  attendancePct: number
  certificates: number
  pendingFees: number
  enrollmentNo: string
  batch: string | null
}

export default function StudentDashboard() {
  const { data: session } = useSession()
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/student/dashboard")
        if (res.ok) {
          const json = await res.json()
          setData(json)
        }
      } catch {
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">
          Welcome back, {session?.user?.name || "Student"}
        </h1>
        <p className="text-roan-slate mt-1">
          {data
            ? `Enrollment: ${data.enrollmentNo} | Batch: ${data.batch || "N/A"}`
            : "Here's your academic overview."}
        </p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {[
          { label: "Enrolled Courses", value: data?.enrolledCourses ?? "-", icon: BookOpen },
          { label: "Upcoming Exams", value: data?.upcomingExams ?? "-", icon: FileText },
          { label: "Attendance", value: data ? `${data.attendancePct}%` : "-", icon: Clock },
          { label: "Certificates", value: data?.certificates ?? "-", icon: Award },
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
              {stat.label === "Attendance" && data && data.attendancePct < 75 && (
                <AlertCircle size={16} className="text-red-400" />
              )}
            </div>
            <div className="text-2xl font-display font-bold text-roan-cream">
              {loading ? <Loader2 size={20} className="animate-spin" /> : stat.value}
            </div>
            <div className="text-sm text-roan-slate mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-10"
      >
        <h2 className="text-lg font-semibold text-roan-cream mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: "Register for Courses",
              href: "/guitar-classes/portal/student/courses",
              icon: BookOpen,
              color: "text-roan-gold",
              bg: "bg-roan-gold/10",
            },
            {
              label: "Fill Exam Form",
              href: "/guitar-classes/portal/student/exams",
              icon: FileText,
              color: "text-blue-400",
              bg: "bg-blue-400/10",
            },
            {
              label: "View Results",
              href: "/guitar-classes/portal/student/results",
              icon: Award,
              color: "text-emerald-400",
              bg: "bg-emerald-400/10",
            },
            {
              label: "Notifications",
              href: "/guitar-classes/portal/student/notifications",
              icon: Bell,
              color: "text-purple-400",
              bg: "bg-purple-400/10",
            },
          ].map((action) => (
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
              <ChevronRight
                size={16}
                className="text-roan-slate group-hover:text-roan-gold transition-colors"
              />
            </Link>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-10"
      >
        <h2 className="text-lg font-semibold text-roan-cream mb-4">Examination Status</h2>
        <div className="glass rounded-xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            {["Applied", "Institute Verified", "University Approved", "Result Declared"].map(
              (step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                      i <= 1 ? "bg-roan-gold text-roan-navy" : "bg-white/10 text-roan-slate"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <div className="text-xs text-roan-slate text-center max-w-[80px]">{step}</div>
                  {i < 3 && (
                    <div
                      className={`hidden sm:block w-12 h-0.5 ${i < 1 ? "bg-roan-gold" : "bg-white/10"}`}
                    />
                  )}
                </div>
              ),
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
