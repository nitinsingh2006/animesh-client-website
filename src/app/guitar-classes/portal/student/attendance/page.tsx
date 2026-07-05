"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { AlertCircle, Loader2 } from "lucide-react"

interface AttendanceRecord {
  id: string
  date: string
  status: string
}

interface AttendanceData {
  attendances: AttendanceRecord[]
  summary: {
    total: number
    present: number
    absent: number
    leave: number
    percentage: number
  }
}

export default function AttendancePage() {
  const [data, setData] = useState<AttendanceData | null>(null)
  const [loading, setLoading] = useState(true)
  const [month, setMonth] = useState(new Date().getMonth() + 1)
  const [year] = useState(new Date().getFullYear())

  useEffect(() => {
    async function fetchAttendance() {
      setLoading(true)
      try {
        const res = await fetch(`/api/student/attendance?month=${month}&year=${year}`)
        if (res.ok) {
          const json = await res.json()
          setData(json)
        }
      } catch {
      } finally {
        setLoading(false)
      }
    }
    fetchAttendance()
  }, [month, year])

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  const circumference = 2 * Math.PI * 45
  const offset = circumference - ((data?.summary.percentage || 0) / 100) * circumference

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Attendance</h1>
        <p className="text-roan-slate mt-1">View your daily attendance records.</p>
      </motion.div>

      <div className="flex gap-2 mt-6 mb-6 overflow-x-auto pb-2">
        {monthNames.map((name, i) => (
          <button
            key={i}
            onClick={() => setMonth(i + 1)}
            className={`px-4 py-1.5 text-xs rounded-full whitespace-nowrap transition-all ${
              month === i + 1
                ? "bg-roan-gold/10 text-roan-gold border border-roan-gold/20"
                : "bg-white/5 text-roan-slate border border-roan-border hover:text-roan-cream"
            }`}
          >
            {name.slice(0, 3)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={24} className="animate-spin text-roan-gold" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="glass rounded-2xl p-6 text-center">
              <div className="relative w-32 h-32 mx-auto">
                <svg className="w-32 h-32 -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke={data && data.summary.percentage >= 75 ? "#4ade80" : "#f87171"}
                    strokeWidth="8"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div>
                    <div
                      className={`text-3xl font-bold ${data && data.summary.percentage >= 75 ? "text-emerald-400" : "text-red-400"}`}
                    >
                      {data?.summary.percentage || 0}%
                    </div>
                    <div className="text-xs text-roan-slate">Overall</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-6">
                <div className="bg-emerald-400/10 rounded-xl p-3">
                  <div className="text-lg font-bold text-emerald-400">
                    {data?.summary.present || 0}
                  </div>
                  <div className="text-xs text-roan-slate">Present</div>
                </div>
                <div className="bg-red-400/10 rounded-xl p-3">
                  <div className="text-lg font-bold text-red-400">{data?.summary.absent || 0}</div>
                  <div className="text-xs text-roan-slate">Absent</div>
                </div>
                <div className="bg-yellow-400/10 rounded-xl p-3">
                  <div className="text-lg font-bold text-yellow-400">
                    {data?.summary.leave || 0}
                  </div>
                  <div className="text-xs text-roan-slate">Leave</div>
                </div>
              </div>

              {data && data.summary.percentage < 75 && (
                <div className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-2">
                  <AlertCircle size={14} className="text-red-400" />
                  <span className="text-xs text-red-400">
                    Attendance below 75% minimum requirement
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <div className="glass rounded-2xl p-6">
              <h3 className="font-semibold text-roan-cream mb-4">
                {monthNames[month - 1]} {year}
              </h3>
              <div className="space-y-1">
                {data?.attendances.map((record) => {
                  const date = new Date(record.date)
                  const dayName = date.toLocaleDateString("en-IN", { weekday: "short" })
                  const dayNum = date.getDate()
                  return (
                    <div
                      key={record.id}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors"
                    >
                      <span className="text-xs text-roan-slate w-8">{dayName}</span>
                      <span className="text-sm text-roan-cream w-8">{dayNum}</span>
                      <div
                        className={`flex-1 h-2 rounded-full ${
                          record.status === "PRESENT"
                            ? "bg-emerald-400/30"
                            : record.status === "ABSENT"
                              ? "bg-red-400/30"
                              : "bg-yellow-400/30"
                        }`}
                      >
                        <div
                          className={`h-full rounded-full ${
                            record.status === "PRESENT"
                              ? "bg-emerald-400 w-full"
                              : record.status === "ABSENT"
                                ? "bg-red-400 w-full"
                                : "bg-yellow-400 w-full"
                          }`}
                        />
                      </div>
                      <span
                        className={`text-xs font-medium ${
                          record.status === "PRESENT"
                            ? "text-emerald-400"
                            : record.status === "ABSENT"
                              ? "text-red-400"
                              : "text-yellow-400"
                        }`}
                      >
                        {record.status}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
