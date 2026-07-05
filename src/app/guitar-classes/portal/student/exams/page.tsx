"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Calendar, Clock, AlertCircle, CheckCircle, Loader2, IndianRupee } from "lucide-react"
import { toast } from "sonner"
import { formatDate } from "@/lib/utils"

interface ExamSettingData {
  id: string
  name: string
  examDate: string | null
  formDeadline: string | null
  fee: number
  isActive: boolean
  course: { id: string; name: string }
}

interface ApplicationData {
  id: string
  examSetting: ExamSettingData
  semester: { id: string; name: string } | null
  status: string
  submittedAt: string
}

export default function ExamForms() {
  const [examSettings, setExamSettings] = useState<ExamSettingData[]>([])
  const [applications, setApplications] = useState<ApplicationData[]>([])
  const [eligibility, setEligibility] = useState({
    attendancePct: 0,
    isEligible: false,
    pendingFees: 0,
  })
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/student/exam-form")
        if (res.ok) {
          const json = await res.json()
          setExamSettings(json.examSettings)
          setApplications(json.applications)
          setEligibility(json.eligibility)
        }
      } catch {
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  async function handleSubmit(settingId: string) {
    setSubmitting(true)
    try {
      const res = await fetch("/api/student/exam-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ examSettingId: settingId }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error)
      }

      toast.success("Exam form submitted successfully!")
      const refreshRes = await fetch("/api/student/exam-form")
      if (refreshRes.ok) {
        const json = await refreshRes.json()
        setApplications(json.applications)
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to submit form")
    } finally {
      setSubmitting(false)
    }
  }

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
        <h1 className="text-2xl font-display font-bold text-roan-cream">Examination Form</h1>
        <p className="text-roan-slate mt-1">Fill and submit your end-semester examination form.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-xs text-roan-slate">Attendance</div>
          <div
            className={`text-2xl font-bold mt-1 ${eligibility.attendancePct >= 75 ? "text-emerald-400" : "text-red-400"}`}
          >
            {eligibility.attendancePct}%
          </div>
          <div className="text-xs text-roan-slate mt-1">
            {eligibility.attendancePct >= 75 ? "Eligible" : "Below 75% required"}
          </div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-xs text-roan-slate">Pending Fees</div>
          <div
            className={`text-2xl font-bold mt-1 ${eligibility.pendingFees === 0 ? "text-emerald-400" : "text-red-400"}`}
          >
            {eligibility.pendingFees}
          </div>
          <div className="text-xs text-roan-slate mt-1">
            {eligibility.pendingFees === 0 ? "Cleared" : "Fee pending"}
          </div>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <div className="text-xs text-roan-slate">Status</div>
          <div
            className={`text-2xl font-bold mt-1 ${eligibility.isEligible ? "text-emerald-400" : "text-red-400"}`}
          >
            {eligibility.isEligible ? "Eligible" : "Not Eligible"}
          </div>
          <div className="text-xs text-roan-slate mt-1">Exam form status</div>
        </div>
      </div>

      {examSettings.map((setting) => {
        const applied = applications.find((a) => a.examSetting.id === setting.id)
        return (
          <motion.div
            key={setting.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl p-6 mt-6"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-roan-cream">{setting.name}</h3>
                <p className="text-sm text-roan-slate mt-1">{setting.course.name}</p>
              </div>
              <div className="flex items-center gap-2">
                <IndianRupee size={16} className="text-roan-gold" />
                <span className="text-lg font-bold text-roan-cream">{setting.fee}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-4 text-sm text-roan-slate">
              {setting.examDate && (
                <span className="flex items-center gap-1">
                  <Calendar size={14} /> Exam: {formatDate(setting.examDate)}
                </span>
              )}
              {setting.formDeadline && (
                <span className="flex items-center gap-1">
                  <Clock size={14} /> Deadline: {formatDate(setting.formDeadline)}
                </span>
              )}
            </div>

            {applied ? (
              <div className="mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2">
                <CheckCircle size={16} className="text-emerald-400" />
                <span className="text-sm text-emerald-400">
                  Applied - Status: {applied.status.replace(/_/g, " ")}
                </span>
              </div>
            ) : (
              <button
                onClick={() => handleSubmit(setting.id)}
                disabled={submitting || !eligibility.isEligible}
                className="mt-4 px-8 py-3 bg-roan-gold text-roan-navy font-semibold rounded-xl hover:bg-roan-gold-light transition-all disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Submit Examination Form"}
              </button>
            )}
          </motion.div>
        )
      })}

      {examSettings.length === 0 && (
        <div className="glass rounded-2xl p-8 mt-6 text-center">
          <AlertCircle size={24} className="mx-auto text-roan-slate mb-2" />
          <p className="text-roan-slate">No exam settings available at the moment.</p>
        </div>
      )}

      {applications.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8">
          <h2 className="text-lg font-semibold text-roan-cream mb-4">Your Applications</h2>
          <div className="space-y-3">
            {applications.map((app) => (
              <div key={app.id} className="glass rounded-xl p-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-roan-cream">{app.examSetting.name}</div>
                  <div className="text-xs text-roan-slate mt-1">
                    Submitted: {formatDate(app.submittedAt)}
                  </div>
                </div>
                <span
                  className={`px-3 py-1 text-xs rounded-full ${
                    app.status === "APPLIED"
                      ? "bg-blue-400/10 text-blue-400"
                      : app.status === "INSTITUTE_VERIFIED"
                        ? "bg-roan-gold/10 text-roan-gold"
                        : app.status === "UNIVERSITY_APPROVED"
                          ? "bg-emerald-400/10 text-emerald-400"
                          : "bg-purple-400/10 text-purple-400"
                  }`}
                >
                  {app.status.replace(/_/g, " ")}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
