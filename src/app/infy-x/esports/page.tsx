"use client"

import { Trophy, Users, Calendar } from "lucide-react"
import { SectionReveal, StaggerChildren, StaggerItem } from "@/components/section-reveal"

export default function InfyXEsports() {
  const tournaments = [
    {
      name: "Infy-X Championship Series",
      prize: "$2.5M",
      date: "March 2026",
      game: "Chronos: Reborn",
      participants: "128 Teams",
    },
    {
      name: "Nebula Arena Open",
      prize: "$500K",
      date: "May 2026",
      game: "Nebula Arena",
      participants: "256 Teams",
    },
    {
      name: "Byte Brawl World Cup",
      prize: "$1M",
      date: "August 2026",
      game: "Byte Brawl",
      participants: "64 Teams",
    },
  ]

  const teams = [
    { name: "Infy-X Alpha", roster: "5", titles: "12", region: "Asia" },
    { name: "Infy-X Nova", roster: "5", titles: "8", region: "Europe" },
    { name: "Infy-X Blaze", roster: "5", titles: "5", region: "Americas" },
  ]

  return (
    <div className="min-h-[100dvh] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-[#00D4FF] text-sm font-bold tracking-[0.2em] uppercase">
              Competitive Gaming
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mt-3 mb-6">
              Infy-X <span className="text-[#00D4FF]">Esports</span>
            </h1>
            <p className="text-white/40 max-w-2xl mx-auto">
              Where the best players compete for glory and massive prize pools.
            </p>
          </div>
        </SectionReveal>

        <StaggerChildren>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
            {tournaments.map((t) => (
              <StaggerItem key={t.name}>
                <div className="p-8 rounded-2xl border border-[#00D4FF]/10 bg-gradient-to-br from-[#0A0A1A] to-[#050510] h-full">
                  <div className="flex items-center justify-between mb-4">
                    <Trophy size={24} className="text-[#00D4FF]" />
                    <span className="text-2xl font-display font-bold text-[#00D4FF]">
                      {t.prize}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-white mb-2">{t.name}</h3>
                  <p className="text-white/40 text-sm mb-4">{t.game}</p>
                  <div className="flex items-center justify-between text-sm text-white/30 pt-4 border-t border-[#00D4FF]/10">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} /> {t.date}
                    </span>
                    <span>{t.participants}</span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerChildren>

        <SectionReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-white">
              Our <span className="text-[#00D4FF]">Teams</span>
            </h2>
          </div>
        </SectionReveal>
        <StaggerChildren>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teams.map((team) => (
              <StaggerItem key={team.name}>
                <div className="p-8 rounded-2xl border border-[#00D4FF]/10 bg-gradient-to-br from-[#0A0A1A] to-[#050510] text-center">
                  <Users size={28} className="text-[#00D4FF] mx-auto mb-4" />
                  <h3 className="text-xl font-display font-bold text-white mb-2">{team.name}</h3>
                  <div className="space-y-2 text-sm text-white/40">
                    <p>Roster: {team.roster} Players</p>
                    <p>Titles: {team.titles}</p>
                    <p>Region: {team.region}</p>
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
