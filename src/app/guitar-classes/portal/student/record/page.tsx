"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Loader2, Download } from "lucide-react"

interface RecordData {
  student: {
    enrollmentNo: string
    name: string
    batch: string | null
  }
  semesters: Array<{
    semester: string
    subjects: Array<{
      examName: string
      marks: number | null
      total: number
      grade: string | null
      status: string
      percentage: number
    }>
  }>
}

export default function AcademicRecord() {
  const [record, setRecord] = useState<RecordData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchRecord() {
      try {
        const [profileRes, resultsRes] = await Promise.all([
          fetch("/api/student/profile"),
          fetch("/api/student/results"),
        ])
        const profile = profileRes.ok ? await profileRes.json() : null
        const results = resultsRes.ok ? await resultsRes.json() : { semesters: [] }

        setRecord({
          student: {
            enrollmentNo: profile?.student?.enrollmentNo || "N/A",
            name: profile?.name || "Student",
            batch: profile?.student?.batch || null,
          },
          semesters: results.semesters,
        })
      } catch {
      } finally {
        setLoading(false)
      }
    }
    fetchRecord()
  }, [])

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto flex items-center justify-center min-h-[50vh]">
        <Loader2 size={32} className="animate-spin text-roan-gold" />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-display font-bold text-roan-cream">Academic Record</h1>
          <p className="text-roan-slate mt-1">Complete academic transcript.</p>
        </div>
        <button className="px-4 py-2 text-sm text-roan-gold border border-roan-gold/20 rounded-xl hover:bg-roan-gold/10 transition-all flex items-center gap-2">
          <Download size={14} /> Download PDF
        </button>
      </motion.div>

      {record && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass rounded-2xl p-6 mt-8"
        >
          <div className="border-b border-roan-border pb-4 mb-6">
            <h2 className="text-lg font-semibold text-roan-cream">ROAN Guitar Academy</h2>
            <p className="text-sm text-roan-slate mt-1">Academic Transcript</p>
            <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
              <div>
                <span className="text-roan-slate">Student: </span>
                <span className="text-roan-cream font-medium">{record.student.name}</span>
              </div>
              <div>
                <span className="text-roan-slate">Enrollment No: </span>
                <span className="text-roan-cream font-medium">{record.student.enrollmentNo}</span>
              </div>
              <div>
                <span className="text-roan-slate">Batch: </span>
                <span className="text-roan-cream font-medium">{record.student.batch || "N/A"}</span>
              </div>
            </div>
          </div>

          {record.semesters.length === 0 ? (
            <p className="text-roan-slate text-center py-8">No academic records available yet.</p>
          ) : (
            record.semesters.map((sem, si) => {
              const totalPct =
                sem.subjects.length > 0
                  ? Math.round(
                      sem.subjects.reduce((s, sub) => s + sub.percentage, 0) / sem.subjects.length,
                    )
                  : 0
              const passed = sem.subjects.filter((s) => s.status === "PASS").length
              const total = sem.subjects.length

              return (
                <div key={si} className="mb-6 last:mb-0">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-roan-cream">{sem.semester}</h3>
                    <div className="text-sm">
                      <span className="text-roan-slate">Total: </span>
                      <span className="text-roan-cream font-medium">{totalPct}%</span>
                      <span className="text-roan-slate ml-3">Passed: </span>
                      <span className="text-emerald-400 font-medium">
                        {passed}/{total}
                      </span>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-roan-border">
                          <th className="text-left text-xs text-roan-slate font-medium uppercase py-2 pr-4">
                            Subject
                          </th>
                          <th className="text-right text-xs text-roan-slate font-medium uppercase py-2 px-4">
                            Marks
                          </th>
                          <th className="text-right text-xs text-roan-slate font-medium uppercase py-2 px-4">
                            Total
                          </th>
                          <th className="text-right text-xs text-roan-slate font-medium uppercase py-2 px-4">
                            Grade
                          </th>
                          <th className="text-right text-xs text-roan-slate font-medium uppercase py-2 pl-4">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {sem.subjects.map((sub, i) => (
                          <tr key={i} className="border-b border-roan-border/50">
                            <td className="py-3 pr-4 text-roan-cream">{sub.examName}</td>
                            <td className="py-3 px-4 text-right text-roan-cream">
                              {sub.marks ?? "N/A"}
                            </td>
                            <td className="py-3 px-4 text-right text-roan-slate">{sub.total}</td>
                            <td className="py-3 px-4 text-right font-bold text-gradient">
                              {sub.grade || "N/A"}
                            </td>
                            <td className="py-3 pl-4 text-right">
                              <span
                                className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                                  sub.status === "PASS"
                                    ? "text-emerald-400 bg-emerald-400/10"
                                    : sub.status === "FAIL"
                                      ? "text-red-400 bg-red-400/10"
                                      : "text-roan-slate bg-white/5"
                                }`}
                              >
                                {sub.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )
            })
          )}
        </motion.div>
      )}
    </div>
  )
}
