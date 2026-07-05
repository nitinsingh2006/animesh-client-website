"use client"

import { motion } from "framer-motion"
import { Search } from "lucide-react"

const students = [
  {
    name: "Arjun Mehta",
    enrollment: "ROAN-GC-2026-0001",
    course: "Advanced Guitar",
    attendance: "92%",
    email: "arjun@email.com",
    phone: "+91 98765 00001",
  },
  {
    name: "Priya Sharma",
    enrollment: "ROAN-GC-2026-0002",
    course: "Intermediate Guitar",
    attendance: "88%",
    email: "priya@email.com",
    phone: "+91 98765 00002",
  },
  {
    name: "Rahul Verma",
    enrollment: "ROAN-GC-2026-0003",
    course: "Beginner Guitar",
    attendance: "95%",
    email: "rahul@email.com",
    phone: "+91 98765 00003",
  },
  {
    name: "Sneha Patel",
    enrollment: "ROAN-GC-2026-0004",
    course: "Advanced Guitar",
    attendance: "78%",
    email: "sneha@email.com",
    phone: "+91 98765 00004",
  },
  {
    name: "Vikram Singh",
    enrollment: "ROAN-GC-2026-0005",
    course: "Electric Guitar",
    attendance: "85%",
    email: "vikram@email.com",
    phone: "+91 98765 00005",
  },
]

export default function FacultyStudents() {
  return (
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Student List</h1>
        <p className="text-roan-slate mt-1">View and manage your assigned students.</p>
      </motion.div>

      <div className="flex flex-col sm:flex-row gap-4 mt-8 mb-6">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-roan-slate" />
          <input
            type="text"
            placeholder="Search students..."
            className="w-full pl-12 pr-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50"
          />
        </div>
        <select className="px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-slate focus:outline-none focus:border-roan-gold/50">
          <option>All Courses</option>
          <option>Advanced Guitar</option>
          <option>Intermediate Guitar</option>
          <option>Beginner Guitar</option>
        </select>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-roan-border">
                {["Student", "Enrollment", "Course", "Attendance", "Contact"].map((h) => (
                  <th
                    key={h}
                    className="text-left text-xs text-roan-slate font-medium uppercase tracking-wider px-4 py-4"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => (
                <motion.tr
                  key={s.enrollment}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-roan-border/50 last:border-0 hover:bg-white/5 transition-colors"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-roan-gold/20 flex items-center justify-center">
                        <span className="text-xs font-bold text-roan-gold">{s.name.charAt(0)}</span>
                      </div>
                      <span className="text-sm text-roan-cream">{s.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-roan-slate">{s.enrollment}</td>
                  <td className="px-4 py-4 text-sm text-roan-cream">{s.course}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`text-sm font-medium ${parseInt(s.attendance) >= 90 ? "text-emerald-400" : parseInt(s.attendance) >= 75 ? "text-roan-gold" : "text-red-400"}`}
                    >
                      {s.attendance}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <button className="text-xs text-roan-gold hover:underline">View Details</button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
