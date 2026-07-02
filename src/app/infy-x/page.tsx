"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, Gamepad2, Clock } from "lucide-react"

export default function InfyXPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0A1A] via-[#0A0A1A] to-roan-navy">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="relative max-w-4xl mx-auto px-4 pt-32 pb-20 text-center">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-roan-slate hover:text-roan-cream transition-colors mb-12">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="w-20 h-20 mx-auto rounded-2xl bg-[#00D4FF]/10 flex items-center justify-center mb-8 shadow-lg shadow-[#00D4FF]/10">
            <Gamepad2 size={36} className="text-[#00D4FF]" />
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-roan-cream mb-4">
            <span className="text-[#00D4FF]">Infy</span>-X
          </h1>
          <p className="text-xl text-roan-slate mb-4 max-w-2xl mx-auto leading-relaxed">
            Where gaming meets innovation. A dedicated gaming studio for development, competitive esports, and digital entertainment.
          </p>
          <p className="text-roan-slate/60 mb-12 max-w-xl mx-auto">
            From indie game development to competitive gaming tournaments — Infy-X is your gateway to the gaming universe. We're building a community of creators, players, and innovators.
          </p>

          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#00D4FF]/10 border border-[#00D4FF]/20 text-[#00D4FF]">
            <Clock size={18} />
            <span className="font-medium">Coming Soon</span>
          </div>
        </motion.div>

        <div className="mt-20 grid grid-cols-3 gap-8 max-w-md mx-auto">
          {["Game Development", "Esports", "Content Creation"].map((item) => (
            <div key={item} className="text-center">
              <div className="text-xs text-[#00D4FF]/60 uppercase tracking-wider">{item}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
