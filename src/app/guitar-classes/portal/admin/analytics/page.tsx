"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { TrendingUp, Users, Award, Loader2, BookOpen } from "lucide-react"

interface Stats {
  totalUsers: number
  totalStudents: number
  activeStudents: number
  totalCourses: number
}

export default function Analytics() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      try {
        const [usersRes, studentsRes] = await Promise.all([
          fetch("/api/admin/users"),
          fetch("/api/admin/students"),
        ])
        const usersData = usersRes.ok ? await usersRes.json() : { users: [] }
        const studentsData = studentsRes.ok ? await studentsRes.json() : { students: [] }

        setStats({
          totalUsers: usersData.users?.length || 0,
          totalStudents: studentsData.students?.length || 0,
          activeStudents:
            studentsData.students?.filter(
              (s: { user?: { isActive?: boolean } }) => s.user?.isActive !== false,
            ).length || 0,
          totalCourses: 4,
        })
      } catch {
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto flex items-center justify-center min-h-[50vh]">
        <Loader2 size={32} className="animate-spin text-roan-gold" />
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Analytics</h1>
        <p className="text-roan-slate mt-1">Organization-wide analytics and insights.</p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {[
          { label: "Total Users", value: stats?.totalUsers || 0, icon: Users },
          { label: "Total Students", value: stats?.totalStudents || 0, icon: Award },
          { label: "Active Students", value: stats?.activeStudents || 0, icon: TrendingUp },
          { label: "Active Courses", value: stats?.totalCourses || 0, icon: BookOpen },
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="glass rounded-2xl p-6">
            <h3 className="font-semibold text-roan-cream mb-4">Enrollments by Course</h3>
            <div className="space-y-4">
              {[
                { course: "Advanced Guitar", count: 1, percentage: 50 },
                { course: "Intermediate Guitar", count: 1, percentage: 50 },
                { course: "Beginner Guitar", count: 0, percentage: 0 },
                { course: "Electric Guitar", count: 0, percentage: 0 },
              ].map((item) => (
                <div key={item.course}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-roan-cream">{item.course}</span>
                    <span className="text-roan-slate">{item.count} students</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-roan-gold to-roan-gold-light rounded-full transition-all"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="glass rounded-2xl p-6">
            <h3 className="font-semibold text-roan-cream mb-4">Pass Percentage Trend</h3>
            <div className="space-y-4">
              {[
                { year: "2025", rate: 92, color: "from-roan-gold to-roan-gold/60" },
                { year: "2026", rate: 100, color: "from-roan-gold to-roan-gold-light" },
              ].map((item) => (
                <div key={item.year}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-roan-cream">Session {item.year}</span>
                    <span className="text-roan-gold">{item.rate}%</span>
                  </div>
                  <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                      style={{ width: `${item.rate}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
