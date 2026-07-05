"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { BookOpen, Clock, IndianRupee, Loader2 } from "lucide-react"

interface CourseData {
  id: string
  name: string
  code: string
  level: string
  duration: string
  fee: number
  genre: string | null
}

interface EnrollmentData {
  id: string
  courseId: string
  course: CourseData
  status: string
}

const staticCourses: CourseData[] = [
  {
    id: "1",
    name: "Advanced Guitar Mastery",
    code: "GC-ADV-001",
    level: "Advanced",
    duration: "12 Months",
    fee: 35000,
    genre: "General",
  },
  {
    id: "2",
    name: "Intermediate Guitar",
    code: "GC-INT-001",
    level: "Intermediate",
    duration: "6 Months",
    fee: 20000,
    genre: "General",
  },
  {
    id: "3",
    name: "Beginner Guitar",
    code: "GC-BEG-001",
    level: "Beginner",
    duration: "6 Months",
    fee: 15000,
    genre: "Acoustic",
  },
  {
    id: "4",
    name: "Electric Guitar",
    code: "GC-ELC-001",
    level: "All Levels",
    duration: "6 Months",
    fee: 22000,
    genre: "Electric",
  },
]

export default function CourseRegistration() {
  const [enrollments, setEnrollments] = useState<EnrollmentData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const profileRes = await fetch("/api/student/profile")
        if (profileRes.ok) {
          const profileData = await profileRes.json()
          setEnrollments(profileData.student?.enrollments || [])
        }
      } catch {
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const enrolledIds = enrollments.filter((e) => e.status === "ACTIVE").map((e) => e.courseId)

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto flex items-center justify-center min-h-[50vh]">
        <Loader2 size={32} className="animate-spin text-roan-gold" />
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Course Registration</h1>
        <p className="text-roan-slate mt-1">Browse and enroll in available courses.</p>
      </motion.div>

      <div className="flex flex-wrap gap-2 mt-6 mb-4">
        {enrollments
          .filter((e) => e.status === "ACTIVE")
          .map((enr) => (
            <span
              key={enr.id}
              className="px-3 py-1 text-xs bg-roan-gold/10 text-roan-gold rounded-full border border-roan-gold/20"
            >
              Enrolled: {enr.course?.name}
            </span>
          ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {staticCourses.map((course, i) => {
          const isEnrolled =
            enrolledIds.includes(course.id) ||
            enrollments.some((e) => e.course?.name === course.name)
          return (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`glass rounded-xl p-5 border transition-all ${isEnrolled ? "border-roan-gold/40" : "border-roan-border"}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-roan-cream">{course.name}</h3>
                  <span className="text-xs text-roan-gold">{course.level}</span>
                </div>
                <BookOpen size={18} className="text-roan-gold" />
              </div>
              <div className="flex items-center gap-4 text-sm text-roan-slate mb-4">
                <span className="flex items-center gap-1">
                  <Clock size={14} />
                  {course.duration}
                </span>
                <span className="flex items-center gap-1">
                  <IndianRupee size={14} />
                  {course.fee.toLocaleString()}
                </span>
              </div>
              <button
                disabled
                className={`w-full py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isEnrolled
                    ? "bg-roan-gold/10 text-roan-gold border border-roan-gold/20"
                    : "bg-white/5 text-roan-slate border border-roan-border"
                }`}
              >
                {isEnrolled ? "Enrolled" : "Contact Admin"}
              </button>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
