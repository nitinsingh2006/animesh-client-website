"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, Compass, Clock } from "lucide-react"

export default function XploreTrailsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1A0F] via-[#0A1A0F] to-roan-navy">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="relative max-w-4xl mx-auto px-4 pt-32 pb-20 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-roan-slate hover:text-roan-cream transition-colors mb-12"
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-20 h-20 mx-auto rounded-2xl bg-[#4ADE80]/10 flex items-center justify-center mb-8">
            <Compass size={36} className="text-[#4ADE80]" />
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-roan-cream mb-4">
            Xplore <span className="text-[#4ADE80]">Trails</span>
          </h1>
          <p className="text-xl text-roan-slate mb-4 max-w-2xl mx-auto leading-relaxed">
            Adventure awaits. Trekking, camping, expeditions, and outdoor experiences crafted for
            thrill-seekers and nature lovers.
          </p>
          <p className="text-roan-slate/60 mb-12 max-w-xl mx-auto">
            From the highest peaks to the deepest forests — Xplore Trails is your companion for
            unforgettable adventures. We&apos;re mapping out experiences that connect you with
            nature and challenge your limits.
          </p>

          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#4ADE80]/10 border border-[#4ADE80]/20 text-[#4ADE80]">
            <Clock size={18} />
            <span className="font-medium">Coming Soon</span>
          </div>
        </motion.div>

        <div className="mt-20 grid grid-cols-3 gap-8 max-w-md mx-auto">
          {["Trekking", "Camping", "Expeditions"].map((item) => (
            <div key={item} className="text-center">
              <div className="text-xs text-[#4ADE80]/60 uppercase tracking-wider">{item}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
