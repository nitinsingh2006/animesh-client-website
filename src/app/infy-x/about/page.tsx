"use client"

import { Code, Wifi, Trophy, Target } from "lucide-react"
import { SectionReveal, StaggerChildren, StaggerItem } from "@/components/section-reveal"

export default function InfyXAbout() {
  const pillars = [
    {
      title: "Innovation",
      desc: "Pushing the boundaries of what's possible in interactive entertainment.",
      icon: Code,
    },
    {
      title: "Community",
      desc: "Building vibrant, inclusive communities around every title.",
      icon: Wifi,
    },
    {
      title: "Esports",
      desc: "Professional competitive gaming with massive prize pools.",
      icon: Trophy,
    },
    {
      title: "Accessibility",
      desc: "Games for everyone — regardless of platform or ability.",
      icon: Target,
    },
  ]

  const timeline = [
    {
      year: "2019",
      event: "Infy-X Founded",
      desc: "Started as a small indie game studio in Chandigarh.",
    },
    { year: "2020", event: "First Title", desc: "Released Chronos: Reborn to critical acclaim." },
    {
      year: "2021",
      event: "Esports Division",
      desc: "Launched professional esports arm with $1M prize pool.",
    },
    {
      year: "2023",
      event: "Global Reach",
      desc: "Expanded to 50+ countries with 5M+ active players.",
    },
    {
      year: "2025",
      event: "Next Chapter",
      desc: "Pioneering AI-driven game worlds and VR experiences.",
    },
  ]

  return (
    <div className="min-h-[100dvh] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-[#00D4FF] text-sm font-bold tracking-[0.2em] uppercase">
              About Us
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mt-3 mb-6">
              Our <span className="text-[#00D4FF]">Story</span>
            </h1>
            <p className="text-white/40 max-w-2xl mx-auto">
              From a garage startup to a global gaming powerhouse — the Infy-X journey.
            </p>
          </div>
        </SectionReveal>

        <StaggerChildren>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            {pillars.map((pillar) => (
              <StaggerItem key={pillar.title}>
                <div className="p-8 rounded-2xl border border-[#00D4FF]/10 bg-gradient-to-br from-[#0A0A1A] to-[#050510] text-center h-full">
                  <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-[#00D4FF]/20 to-[#00D4FF]/5 flex items-center justify-center mb-5">
                    <pillar.icon size={28} className="text-[#00D4FF]" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-white mb-3">{pillar.title}</h3>
                  <p className="text-white/40 text-sm leading-relaxed">{pillar.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerChildren>

        <SectionReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
              Our <span className="text-[#00D4FF]">Timeline</span>
            </h2>
          </div>
        </SectionReveal>
        <StaggerChildren>
          <div className="space-y-6 max-w-3xl mx-auto">
            {timeline.map((item) => (
              <StaggerItem key={item.year}>
                <div className="flex items-start gap-6 p-6 rounded-2xl border border-[#00D4FF]/10 bg-gradient-to-br from-[#0A0A1A] to-[#050510]">
                  <div className="w-20 flex-shrink-0 text-[#00D4FF] font-display font-bold text-xl">
                    {item.year}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">{item.event}</h3>
                    <p className="text-white/40 text-sm">{item.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerChildren>
      </div>
    </div>
  )
}
