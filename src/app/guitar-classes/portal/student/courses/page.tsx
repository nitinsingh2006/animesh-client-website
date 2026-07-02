"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { BookOpen, Clock, IndianRupee, CheckCircle, Plus } from "lucide-react"

const availableCourses = [
  { id: 1, name: "Advanced Guitar Mastery", level: "Advanced", duration: "12 Months", fee: 35000, status: "Enrolled" },
  { id: 2, name: "Music Theory & Composition", level: "Intermediate", duration: "6 Months", fee: 15000, status: "Available" },
  { id: 3, name: "Electric Guitar Techniques", level: "Advanced", duration: "6 Months", fee: 22000, status: "Available" },
  { id: 4, name: "Classical Guitar", level: "Intermediate", duration: "12 Months", fee: 28000, status: "Available" },
]

export default function CourseRegistration() {
  const [enrolled, setEnrolled] = useState([1])

  const toggleEnroll = (id: number) => {
    setEnrolled((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    )
  }

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Course Registration</h1>
        <p className="text-roan-slate mt-1">Browse and enroll in available courses.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
        {availableCourses.map((course, i) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`glass rounded-xl p-5 border transition-all ${
              enrolled.includes(course.id) ? "border-roan-gold/40" : "border-roan-border"
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-roan-cream">{course.name}</h3>
                <span className="text-xs text-roan-gold">{course.level}</span>
              </div>
              <BookOpen size={18} className="text-roan-gold" />
            </div>
            <div className="flex items-center gap-4 text-sm text-roan-slate mb-4">
              <span className="flex items-center gap-1"><Clock size={14} />{course.duration}</span>
              <span className="flex items-center gap-1"><IndianRupee size={14} />{course.fee.toLocaleString()}</span>
            </div>
            <button
              onClick={() => toggleEnroll(course.id)}
              className={`w-full py-2.5 rounded-xl text-sm font-medium transition-all ${
                enrolled.includes(course.id)
                  ? "bg-roan-gold/10 text-roan-gold border border-roan-gold/20"
                  : "bg-roan-gold text-roan-navy hover:bg-roan-gold-light"
              }`}
            >
              {enrolled.includes(course.id) ? "Enrolled" : "Enroll Now"}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
