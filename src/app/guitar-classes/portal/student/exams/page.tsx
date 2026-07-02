"use client"

import { motion } from "framer-motion"
import { FileText, Calendar, Clock, AlertCircle } from "lucide-react"

export default function ExamForms() {
  return (
    <div className="max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-roan-cream">Examination Form</h1>
        <p className="text-roan-slate mt-1">Fill and submit your end-semester examination form.</p>
      </motion.div>

      <div className="glass rounded-2xl p-8 mt-8">
        <div className="flex items-start gap-3 mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <AlertCircle size={18} className="text-amber-400 mt-0.5" />
          <div>
            <div className="text-sm font-medium text-amber-400">Deadline: 20 July 2026</div>
            <div className="text-xs text-roan-slate mt-1">Submit your examination form before the deadline to avoid late fees.</div>
          </div>
        </div>

        <form className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="text-sm text-roan-slate mb-1.5 block">Course</label>
              <select className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-slate focus:outline-none focus:border-roan-gold/50">
                <option>Advanced Guitar Mastery</option>
                <option>Intermediate Guitar</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-roan-slate mb-1.5 block">Semester</label>
              <select className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-slate focus:outline-none focus:border-roan-gold/50">
                <option>Semester 1</option>
                <option>Semester 2</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm text-roan-slate mb-1.5 block">Subjects</label>
            <div className="space-y-2">
              {["Guitar Performance Theory", "Music Theory Advanced", "Ear Training", "Stage Performance"].map((sub) => (
                <label key={sub} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                  <input type="checkbox" className="rounded border-roan-border text-roan-gold focus:ring-roan-gold" />
                  <span className="text-sm text-roan-cream">{sub}</span>
                </label>
              ))}
            </div>
          </div>

          <button type="submit" className="px-8 py-3 bg-roan-gold text-roan-navy font-semibold rounded-xl hover:bg-roan-gold-light transition-all">
            Submit Examination Form
          </button>
        </form>
      </div>
    </div>
  )
}
