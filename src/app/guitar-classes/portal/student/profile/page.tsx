"use client"

import { useSession } from "next-auth/react"
import { motion } from "framer-motion"
import { User, Mail, Phone, BookOpen, Calendar, MapPin } from "lucide-react"

export default function StudentProfile() {
  const { data: session } = useSession()

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">My Profile</h1>
        <p className="text-roan-slate mt-1">Manage your personal information.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
          <div className="glass rounded-2xl p-6 text-center">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-roan-gold to-roan-gold-dark flex items-center justify-center">
              <span className="text-3xl font-bold text-roan-navy">{session?.user?.name?.charAt(0) || "S"}</span>
            </div>
            <h2 className="text-lg font-semibold text-roan-cream mt-4">{session?.user?.name || "Student"}</h2>
            <p className="text-sm text-roan-slate">Student</p>
            <div className="mt-4 pt-4 border-t border-roan-border">
              <div className="text-xs text-roan-slate">Enrollment No</div>
              <div className="text-sm font-medium text-roan-cream">ROAN-GC-2026-0001</div>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-2">
          <div className="glass rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-roan-cream mb-6">Personal Details</h3>
            <div className="space-y-5">
              {[
                { icon: User, label: "Full Name", value: session?.user?.name || "N/A" },
                { icon: Mail, label: "Email", value: session?.user?.email || "N/A" },
                { icon: Phone, label: "Phone", value: "+91 98765 43210" },
                { icon: Calendar, label: "Date of Birth", value: "01 Jan 2000" },
                { icon: MapPin, label: "Address", value: "Your City, Your State" },
                { icon: BookOpen, label: "Course", value: "Advanced Guitar" },
              ].map((field) => (
                <div key={field.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-roan-gold/10 flex items-center justify-center">
                    <field.icon size={18} className="text-roan-gold" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-roan-slate">{field.label}</div>
                    <div className="text-sm font-medium text-roan-cream">{field.value}</div>
                  </div>
                  <button className="text-xs text-roan-gold hover:underline">Edit</button>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
