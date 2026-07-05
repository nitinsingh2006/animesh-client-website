"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { BookMarked, Loader2 } from "lucide-react"

interface AssessmentData {
  id: string
  marks: number
  maxMarks: number
  type: string
  percentage: number
}

interface SubjectMarks {
  subject: { id: string; name: string; credits: number }
  assessments: AssessmentData[]
}

export default function MarksPage() {
  const [subjects, setSubjects] = useState<SubjectMarks[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchMarks() {
      try {
        const res = await fetch("/api/student/marks")
        if (res.ok) {
          const json = await res.json()
          setSubjects(json.subjects)
        }
      } catch {
      } finally {
        setLoading(false)
      }
    }
    fetchMarks()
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
        <h1 className="text-2xl font-display font-bold text-roan-cream">Marks</h1>
        <p className="text-roan-slate mt-1">View your assessment marks per subject.</p>
      </motion.div>

      {subjects.length === 0 ? (
        <div className="glass rounded-2xl p-8 mt-8 text-center">
          <BookMarked size={32} className="mx-auto text-roan-slate mb-2" />
          <p className="text-roan-slate">No marks data available.</p>
        </div>
      ) : (
        subjects.map((subject, si) => {
          const totalPct =
            subject.assessments.length > 0
              ? Math.round(
                  subject.assessments.reduce((s, a) => s + a.percentage, 0) /
                    subject.assessments.length,
                )
              : 0

          return (
            <motion.div
              key={subject.subject.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: si * 0.1 }}
              className="glass rounded-2xl p-6 mt-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-roan-cream">{subject.subject.name}</h3>
                  <span className="text-xs text-roan-slate">{subject.subject.credits} Credits</span>
                </div>
                <div
                  className={`text-lg font-bold ${totalPct >= 75 ? "text-emerald-400" : "text-red-400"}`}
                >
                  {totalPct}%
                </div>
              </div>

              <div className="space-y-3">
                {subject.assessments.map((a) => (
                  <div key={a.id} className="flex items-center gap-4">
                    <div className="w-20 text-xs text-roan-slate uppercase">{a.type}</div>
                    <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          a.percentage >= 75
                            ? "bg-emerald-400"
                            : a.percentage >= 40
                              ? "bg-roan-gold"
                              : "bg-red-400"
                        }`}
                        style={{ width: `${a.percentage}%` }}
                      />
                    </div>
                    <div className="text-sm text-roan-cream w-24 text-right">
                      {a.marks}/{a.maxMarks}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )
        })
      )}
    </div>
  )
}
