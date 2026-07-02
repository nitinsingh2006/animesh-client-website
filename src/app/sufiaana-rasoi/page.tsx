"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, UtensilsCrossed, Clock } from "lucide-react"
import { SectionReveal } from "@/components/section-reveal"

export default function SufiaanaRasoiPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1A0F0A] via-[#1A0F0A] to-roan-navy">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="relative max-w-4xl mx-auto px-4 pt-32 pb-20 text-center">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-roan-slate hover:text-roan-cream transition-colors mb-12">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="w-20 h-20 mx-auto rounded-2xl bg-[#E8634A]/10 flex items-center justify-center mb-8">
            <UtensilsCrossed size={36} className="text-[#E8634A]" />
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-roan-cream mb-4">
            Sufiaana <span className="text-[#E8634A]">Rasoi</span>
          </h1>
          <p className="text-xl text-roan-slate mb-4 max-w-2xl mx-auto leading-relaxed">
            A culinary journey through the rich, aromatic flavors of traditional and contemporary cuisine. Every dish tells a story.
          </p>
          <p className="text-roan-slate/60 mb-12 max-w-xl mx-auto">
            From age-old family recipes to innovative culinary creations — we're crafting an experience that will delight every palate. Our vision is to bring the warmth of home-cooked meals fused with gourmet expertise.
          </p>

          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#E8634A]/10 border border-[#E8634A]/20 text-[#E8634A]">
            <Clock size={18} />
            <span className="font-medium">Coming Soon</span>
          </div>
        </motion.div>

        <div className="mt-20 grid grid-cols-3 gap-8 max-w-md mx-auto">
          {["Traditional Recipes", "Modern Fusion", "Live Cooking"].map((item) => (
            <div key={item} className="text-center">
              <div className="text-xs text-[#E8634A]/60 uppercase tracking-wider">{item}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
