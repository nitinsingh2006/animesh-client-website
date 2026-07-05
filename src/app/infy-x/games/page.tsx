"use client"

import { SectionReveal, StaggerChildren, StaggerItem } from "@/components/section-reveal"

const games = [
  {
    name: "Chronos: Reborn",
    genre: "RPG / Action",
    platform: "PC / Console",
    status: "Released 2022",
    rating: "9.4/10",
    desc: "An open-world RPG where time itself is your weapon. Rewrite history or watch it crumble.",
  },
  {
    name: "Nebula Arena",
    genre: "FPS / Arena Shooter",
    platform: "PC / Mobile",
    status: "Released 2023",
    rating: "8.9/10",
    desc: "Fast-paced zero-gravity combat in procedurally generated space stations.",
  },
  {
    name: "Silk Road Saga",
    genre: "Strategy / MMO",
    platform: "PC / Console",
    status: "Released 2024",
    rating: "9.1/10",
    desc: "Build trade empires across ancient routes in this massive multiplayer strategy game.",
  },
  {
    name: "Byte Brawl",
    genre: "Fighting / Arcade",
    platform: "Console / Mobile",
    status: "Released 2023",
    rating: "8.5/10",
    desc: "Retro-inspired pixel fighters with deep combo systems and online tournaments.",
  },
  {
    name: "Phantom Protocol",
    genre: "Stealth / Tactical",
    platform: "PC / Console",
    status: "In Development",
    rating: "TBD",
    desc: "Infiltrate high-security facilities using next-gen stealth mechanics and environmental manipulation.",
  },
  {
    name: "Aether Drift",
    genre: "Racing / Sci-Fi",
    platform: "PC / Console / Mobile",
    status: "Beta",
    rating: "TBD",
    desc: "Anti-gravity racing through procedurally generated cosmic tracks.",
  },
]

export default function InfyXGames() {
  return (
    <div className="min-h-[100dvh] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-[#00D4FF] text-sm font-bold tracking-[0.2em] uppercase">
              Our Titles
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mt-3 mb-6">
              All <span className="text-[#00D4FF]">Games</span>
            </h1>
            <p className="text-white/40 max-w-2xl mx-auto">
              Explore our diverse library of titles spanning RPGs, shooters, strategy, and more.
            </p>
          </div>
        </SectionReveal>
        <StaggerChildren>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game) => (
              <StaggerItem key={game.name}>
                <div className="group relative overflow-hidden rounded-2xl border border-[#00D4FF]/10 bg-gradient-to-br from-[#0A0A1A] to-[#050510] p-8 hover:border-[#00D4FF]/30 transition-all duration-500 h-full">
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 text-xs font-medium text-[#00D4FF] border border-[#00D4FF]/20 rounded-full">
                      {game.genre}
                    </span>
                    <span className="text-sm text-white/30">{game.platform}</span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">{game.name}</h3>
                  <p className="text-white/40 text-sm leading-relaxed mb-4">{game.desc}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-[#00D4FF]/10">
                    <span className="text-sm text-white/30">{game.status}</span>
                    <span
                      className={`text-sm font-bold ${game.rating === "TBD" ? "text-white/30" : "text-[#00D4FF]"}`}
                    >
                      {game.rating}
                    </span>
                  </div>
                  <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-[#00D4FF]/5 rounded-full blur-3xl group-hover:bg-[#00D4FF]/10 transition-colors" />
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerChildren>
      </div>
    </div>
  )
}
