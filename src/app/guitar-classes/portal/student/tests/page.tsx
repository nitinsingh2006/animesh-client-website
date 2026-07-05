"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { StickyNote, Loader2, TrendingUp } from "lucide-react"
import { formatDate } from "@/lib/utils"

interface TestData {
  id: string
  subject: string
  type: string
  marks: number
  maxMarks: number
  percentage: number
  date: string
}

export default function TestsPage() {
  const [tests, setTests] = useState<TestData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchTests() {
      try {
        const res = await fetch("/api/student/tests")
        if (res.ok) {
          const json = await res.json()
          setTests(json.tests)
        }
      } catch {
      } finally {
        setLoading(false)
      }
    }
    fetchTests()
  }, [])

  const avgPct =
    tests.length > 0 ? Math.round(tests.reduce((s, t) => s + t.percentage, 0) / tests.length) : 0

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
        <h1 className="text-2xl font-display font-bold text-roan-cream">Tests & Assessments</h1>
        <p className="text-roan-slate mt-1">History of all test attempts and scores.</p>
      </motion.div>

      {tests.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass rounded-xl p-5 mt-6"
        >
          <div className="flex items-center gap-3">
            <TrendingUp size={20} className="text-roan-gold" />
            <div>
              <div className="text-xs text-roan-slate">Average Score</div>
              <div
                className={`text-2xl font-bold ${avgPct >= 75 ? "text-emerald-400" : "text-roan-cream"}`}
              >
                {avgPct}%
              </div>
            </div>
            <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden ml-4">
              <div
                className={`h-full rounded-full ${avgPct >= 75 ? "bg-emerald-400" : "bg-roan-gold"}`}
                style={{ width: `${avgPct}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}

      {tests.length === 0 ? (
        <div className="glass rounded-2xl p-8 mt-8 text-center">
          <StickyNote size={32} className="mx-auto text-roan-slate mb-2" />
          <p className="text-roan-slate">No test data available.</p>
        </div>
      ) : (
        <div className="mt-6 space-y-2">
          {tests.map((test, i) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              className="glass rounded-xl p-4 flex items-center gap-4"
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold ${
                  test.percentage >= 75
                    ? "bg-emerald-400/10 text-emerald-400"
                    : test.percentage >= 40
                      ? "bg-roan-gold/10 text-roan-gold"
                      : "bg-red-400/10 text-red-400"
                }`}
              >
                {test.percentage}%
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-roan-cream">{test.subject}</div>
                <div className="text-xs text-roan-slate mt-0.5">
                  {test.type} | {test.marks}/{test.maxMarks} | {formatDate(test.date)}
                </div>
              </div>
              <div className="w-20 h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    test.percentage >= 75
                      ? "bg-emerald-400"
                      : test.percentage >= 40
                        ? "bg-roan-gold"
                        : "bg-red-400"
                  }`}
                  style={{ width: `${test.percentage}%` }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
