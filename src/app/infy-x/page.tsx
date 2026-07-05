"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Zap,
  Gamepad2,
  Trophy,
  Headphones,
  Target,
  Code,
  Wifi,
  Monitor,
} from "lucide-react"
import { SectionReveal, StaggerChildren, StaggerItem } from "@/components/section-reveal"

const particles = [...Array(15)].map(() => ({
  width: 2 + Math.random() * 2,
  height: 2 + Math.random() * 2,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  duration: 2 + Math.random() * 3,
  delay: Math.random() * 2,
}))

function Hero() {
  return (
    <section className="relative min-h-[90dvh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050510] via-[#0A0A1A] to-[#050510]" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,rgba(0,212,255,0.12),transparent_60%)]" />
      <div className="absolute inset-0 [background:linear-gradient(to_right,#00D4FF05_1px,transparent_1px),linear-gradient(to_bottom,#00D4FF05_1px,transparent_1px)] [background-size:80px_80px]" />

      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-[#00D4FF]"
          style={{ width: p.width, height: p.height, left: p.left, top: p.top }}
          animate={{ opacity: [0, 1, 0], scale: [1, 2, 1] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay }}
        />
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-bold tracking-[0.2em] uppercase text-[#00D4FF] border border-[#00D4FF]/30 rounded-full mb-8 backdrop-blur-sm">
            <Zap size={14} /> Next-Gen Gaming
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-8xl font-display font-bold mb-6 leading-[0.95] tracking-tight"
        >
          <span className="bg-gradient-to-r from-white via-[#E0F7FF] to-[#00D4FF] bg-clip-text text-transparent">
            Play Beyond
          </span>
          <br />
          <span className="text-[#00D4FF]">Limits</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Infy-X is the cutting-edge gaming division of ROAN, developing immersive, cross-platform
          experiences that push the boundaries of interactive entertainment.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/infy-x/games"
            className="group px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#0099CC] text-[#050510] font-bold rounded-full hover:shadow-lg hover:shadow-[#00D4FF]/30 transition-all duration-300 flex items-center gap-2"
          >
            Explore Games{" "}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/infy-x/about"
            className="px-8 py-4 text-white/70 border border-[#00D4FF]/30 rounded-full hover:bg-[#00D4FF]/10 transition-all duration-300"
          >
            Our Story
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

function Stats() {
  const stats = [
    { value: "5M+", label: "Players Worldwide", icon: Gamepad2 },
    { value: "12", label: "Active Titles", icon: Monitor },
    { value: "98%", label: "Player Satisfaction", icon: Trophy },
    { value: "100+", label: "Pro Athletes", icon: Headphones },
  ]

  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050510] to-[#0A0A1A]" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="text-center p-6 rounded-2xl bg-[#0A0A1A]/80 border border-[#00D4FF]/10 backdrop-blur-sm"
            >
              <stat.icon className="w-8 h-8 text-[#00D4FF] mx-auto mb-3" />
              <div className="text-3xl md:text-4xl font-display font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-white/40">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function GamesPreview() {
  const games = [
    {
      name: "Chronos: Reborn",
      genre: "RPG / Action",
      platform: "PC / Console",
      desc: "An open-world RPG where time itself is your weapon. Rewrite history or watch it crumble.",
    },
    {
      name: "Nebula Arena",
      genre: "FPS / Arena Shooter",
      platform: "PC / Mobile",
      desc: "Fast-paced zero-gravity combat in procedurally generated space stations.",
    },
    {
      name: "Silk Road Saga",
      genre: "Strategy / MMO",
      platform: "PC / Console",
      desc: "Build trade empires across ancient routes in this massive multiplayer strategy game.",
    },
    {
      name: "Byte Brawl",
      genre: "Fighting / Arcade",
      platform: "Console / Mobile",
      desc: "Retro-inspired pixel fighters with deep combo systems and online tournaments.",
    },
  ]

  return (
    <section className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A1A] to-[#050510]" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-[#00D4FF] text-sm font-bold tracking-[0.2em] uppercase">
              Our Titles
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-3">
              Featured <span className="text-[#00D4FF]">Games</span>
            </h2>
          </div>
        </SectionReveal>
        <StaggerChildren>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {games.map((game) => (
              <StaggerItem key={game.name}>
                <div className="group relative overflow-hidden rounded-2xl border border-[#00D4FF]/10 bg-gradient-to-br from-[#0A0A1A] to-[#050510] p-8 hover:border-[#00D4FF]/30 transition-all duration-500 cursor-pointer">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-2">
                      <span className="px-3 py-1 text-xs font-medium text-[#00D4FF] border border-[#00D4FF]/20 rounded-full">
                        {game.genre}
                      </span>
                    </div>
                    <span className="text-sm text-white/30">{game.platform}</span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">{game.name}</h3>
                  <p className="text-white/40 text-sm leading-relaxed mb-4">{game.desc}</p>
                  <div className="flex items-center gap-2 text-[#00D4FF] text-sm font-semibold group-hover:gap-3 transition-all">
                    Learn More <ArrowRight size={14} />
                  </div>
                  <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-[#00D4FF]/5 rounded-full blur-3xl group-hover:bg-[#00D4FF]/10 transition-colors" />
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerChildren>
        <div className="text-center mt-12">
          <Link
            href="/infy-x/games"
            className="inline-flex items-center gap-2 px-8 py-4 border border-[#00D4FF]/30 text-[#00D4FF] rounded-full hover:bg-[#00D4FF]/10 transition-all duration-300 group"
          >
            View All Games{" "}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function AboutTeaser() {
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

  return (
    <section className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050510] to-[#0A0A1A]" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-[#00D4FF] text-sm font-bold tracking-[0.2em] uppercase">
              Our Mission
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-3">
              Built for <span className="text-[#00D4FF]">Gamers</span>
            </h2>
            <p className="text-white/40 mt-4 max-w-2xl mx-auto">
              Infy-X was founded with a single mission: to create the most immersive, engaging, and
              accessible gaming experiences in the world.
            </p>
          </div>
        </SectionReveal>
        <StaggerChildren>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
      </div>
    </section>
  )
}

function EsportsPreview() {
  return (
    <section className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A1A] to-[#050510]" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#00D4FF] text-sm font-bold tracking-[0.2em] uppercase">
                Esports
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-3 mb-6">
                Competitive <span className="text-[#00D4FF]">Gaming</span>
              </h2>
              <div className="space-y-4 text-white/40 leading-relaxed">
                <p>
                  Infy-X Esports is home to some of the most talented professional gamers in the
                  world. Our tournaments attract millions of viewers and offer multi-million dollar
                  prize pools.
                </p>
                <p>
                  From the Infy-X Championship Series to the Global Open, we host events that define
                  the competitive gaming landscape.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 mt-8">
                {["Live Events", "Pro Teams", "Coaching", "Streaming"].map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 text-sm text-[#00D4FF] border border-[#00D4FF]/20 rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <Link
                href="/infy-x/esports"
                className="inline-flex items-center gap-2 mt-8 text-[#00D4FF] font-semibold group"
              >
                Explore Esports{" "}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden border border-[#00D4FF]/10 bg-gradient-to-br from-[#0A0A1A] to-[#050510] flex items-center justify-center">
                <div className="text-center p-12">
                  <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-[#00D4FF]/20 to-[#00D4FF]/5 border border-[#00D4FF]/20 flex items-center justify-center mb-6">
                    <Trophy size={40} className="text-[#00D4FF]" />
                  </div>
                  <p className="text-white/40 italic">
                    &ldquo;Infy-X Esports has redefined what competitive gaming can be. The
                    tournaments are world-class.&rdquo;
                  </p>
                  <p className="text-[#00D4FF] mt-4 font-semibold">— esports.gg</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full bg-[#00D4FF]/5 blur-3xl" />
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050510] to-[#0A0A1A]" />
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <SectionReveal>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Join the <span className="text-[#00D4FF]">Revolution</span>
          </h2>
          <p className="text-white/40 text-lg mb-10 max-w-2xl mx-auto">
            Whether you are a gamer, developer, or content creator — there is a place for you at
            Infy-X.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/infy-x/contact"
              className="px-10 py-4 bg-gradient-to-r from-[#00D4FF] to-[#0099CC] text-[#050510] font-bold rounded-full hover:shadow-lg hover:shadow-[#00D4FF]/30 transition-all duration-300 flex items-center gap-2"
            >
              Get In Touch <ArrowRight size={18} />
            </Link>
            <Link
              href="/infy-x/games"
              className="px-10 py-4 text-white/70 border border-[#00D4FF]/30 rounded-full hover:bg-[#00D4FF]/10 transition-all duration-300"
            >
              Browse Games
            </Link>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}

export default function InfyXPage() {
  return (
    <>
      <Hero />
      <Stats />
      <GamesPreview />
      <AboutTeaser />
      <EsportsPreview />
      <CTA />
    </>
  )
}
