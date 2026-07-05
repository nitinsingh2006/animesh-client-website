"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Award, Download, TrendingUp, Loader2 } from "lucide-react"

interface ResultData {
  semester: string
  subjects: Array<{
    examName: string
    marks: number | null
    total: number
    grade: string | null
    status: string
    percentage: number
  }>
}

export default function Results() {
  const [semesters, setSemesters] = useState<ResultData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchResults() {
      try {
        const res = await fetch("/api/student/results")
        if (res.ok) {
          const json = await res.json()
          setSemesters(json.semesters)
        }
      } catch {
      } finally {
        setLoading(false)
      }
    }
    fetchResults()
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
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Results</h1>
        <p className="text-roan-slate mt-1">View your semester-wise results.</p>
      </motion.div>

      {semesters.length === 0 && (
        <div className="glass rounded-2xl p-8 mt-8 text-center">
          <Award size={32} className="mx-auto text-roan-slate mb-2" />
          <p className="text-roan-slate">No results published yet.</p>
        </div>
      )}

      {semesters.map((sem, si) => {
        const totalPct =
          sem.subjects.length > 0
            ? Math.round(
                sem.subjects.reduce((s, sub) => s + sub.percentage, 0) / sem.subjects.length,
              )
            : 0

        return (
          <motion.div
            key={sem.semester + si}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: si * 0.1 }}
            className="glass rounded-2xl p-6 mt-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-roan-cream">{sem.semester}</h3>
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp size={16} className="text-emerald-400" />
                <span
                  className={`font-medium ${totalPct >= 75 ? "text-emerald-400" : "text-red-400"}`}
                >
                  {totalPct}%
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {sem.subjects.map((sub, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-white/5">
                  <Award size={18} className="text-roan-gold" />
                  <div className="flex-1">
                    <div className="text-sm text-roan-cream">{sub.examName}</div>
                    <div className="text-xs text-roan-slate">
                      {sub.marks ?? "N/A"}/{sub.total}
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`text-lg font-bold ${sub.status === "PASS" ? "text-gradient" : "text-red-400"}`}
                    >
                      {sub.grade || "N/A"}
                    </div>
                    <div className="text-xs text-roan-slate">{sub.status}</div>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-4 px-4 py-2 text-sm text-roan-gold border border-roan-gold/20 rounded-xl hover:bg-roan-gold/10 transition-all flex items-center gap-2">
              <Download size={14} /> Download Result
            </button>
          </motion.div>
        )
      })}
    </div>
  )
}
