"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { User, Mail, Phone, BookOpen, Calendar, MapPin, Loader2 } from "lucide-react"
import { formatDate } from "@/lib/utils"

interface ProfileData {
  id: string
  name: string
  email: string
  phone: string | null
  image: string | null
  role: string
  student: {
    id: string
    enrollmentNo: string
    batch: string | null
    dateOfBirth: string | null
    address: string | null
    photoUrl: string | null
    enrollments: Array<{
      course: { name: string }
      semester: { name: string } | null
      status: string
    }>
  }
}

export default function StudentProfile() {
  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await fetch("/api/student/profile")
        if (res.ok) {
          const json = await res.json()
          setProfile(json)
        }
      } catch {
      } finally {
        setLoading(false)
      }
    }
    fetchProfile()
  }, [])

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto flex items-center justify-center min-h-[50vh]">
        <Loader2 size={32} className="animate-spin text-roan-gold" />
      </div>
    )
  }

  const student = profile?.student

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">My Profile</h1>
        <p className="text-roan-slate mt-1">Manage your personal information.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          <div className="glass rounded-2xl p-6 text-center">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-roan-gold to-roan-gold-dark flex items-center justify-center overflow-hidden">
              {profile?.image ? (
                <Image
                  src={profile.image}
                  alt=""
                  width={96}
                  height={96}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-3xl font-bold text-roan-navy">
                  {profile?.name?.charAt(0) || "S"}
                </span>
              )}
            </div>
            <h2 className="text-lg font-semibold text-roan-cream mt-4">
              {profile?.name || "Student"}
            </h2>
            <p className="text-sm text-roan-slate">Student</p>
            <div className="mt-4 pt-4 border-t border-roan-border">
              <div className="text-xs text-roan-slate">Enrollment No</div>
              <div className="text-sm font-medium text-roan-cream">
                {student?.enrollmentNo || "N/A"}
              </div>
            </div>
            {student?.batch && (
              <div className="mt-2">
                <div className="text-xs text-roan-slate">Batch</div>
                <div className="text-sm font-medium text-roan-cream">{student.batch}</div>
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
            <h3 className="text-lg font-semibold text-roan-cream mb-6">Personal Details</h3>
            <div className="space-y-5">
              {[
                { icon: User, label: "Full Name", value: profile?.name || "N/A" },
                { icon: Mail, label: "Email", value: profile?.email || "N/A" },
                { icon: Phone, label: "Phone", value: profile?.phone || "N/A" },
                {
                  icon: Calendar,
                  label: "Date of Birth",
                  value: student?.dateOfBirth ? formatDate(student.dateOfBirth) : "Not set",
                },
                { icon: MapPin, label: "Address", value: student?.address || "Not set" },
                {
                  icon: BookOpen,
                  label: "Course",
                  value: student?.enrollments?.[0]?.course?.name || "Not enrolled",
                },
              ].map((field) => (
                <div key={field.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-roan-gold/10 flex items-center justify-center">
                    <field.icon size={18} className="text-roan-gold" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-roan-slate">{field.label}</div>
                    <div className="text-sm font-medium text-roan-cream">{field.value}</div>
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
