"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Music,
  UtensilsCrossed,
  Gamepad2,
  Compass,
  ArrowRight,
  Star,
  ChevronDown,
} from "lucide-react"
import dynamic from "next/dynamic"
import { SectionReveal, StaggerChildren, StaggerItem } from "@/components/section-reveal"
import BranchCard from "@/components/BranchCard"
import { toast } from "sonner"

const HeroScene = dynamic(() => import("@/components/3d/HeroScene"), { ssr: false })

const branches = [
  {
    name: "ROAN Guitar Academy",
    description:
      "Master the art of guitar with world-class instruction. From beginner chords to advanced techniques — unleash your musical potential with our certified faculty.",
    href: "/guitar-classes",
    gradient: "#C8A84E",
    accentColor: "#C8A84E",
    icon: <Music size={24} className="text-roan-gold" />,
    tags: ["Beginner to Advanced", "Certified Faculty", "Online & Offline"],
  },
  {
    name: "Sufiaana Rasoi",
    description:
      "A culinary journey through the rich flavors of traditional and contemporary cuisine. Coming soon — a taste of excellence.",
    href: "/sufiaana-rasoi",
    gradient: "#E8634A",
    accentColor: "#E8634A",
    icon: <UtensilsCrossed size={24} className="text-[#E8634A]" />,
    isPlaceholder: true,
    tags: ["Coming Soon", "Culinary Arts"],
  },
  {
    name: "Infy-X",
    description:
      "Where gaming meets innovation. A dedicated gaming studio for development, competitive gaming, and digital entertainment. Coming soon.",
    href: "/infy-x",
    gradient: "#00D4FF",
    accentColor: "#00D4FF",
    icon: <Gamepad2 size={24} className="text-[#00D4FF]" />,
    isPlaceholder: true,
    tags: ["Coming Soon", "Gaming Studio"],
  },
  {
    name: "Xplore Trails",
    description:
      "Adventure awaits. Trekking, camping, expeditions, and outdoor experiences crafted for thrill-seekers and nature lovers. Coming soon.",
    href: "/xplore-trails",
    gradient: "#4ADE80",
    accentColor: "#4ADE80",
    icon: <Compass size={24} className="text-[#4ADE80]" />,
    isPlaceholder: true,
    tags: ["Coming Soon", "Adventure"],
  },
]

const testimonials = [
  {
    quote:
      "ROAN Guitar Academy transformed my passion into profession. The faculty is world-class and the structured curriculum made learning seamless.",
    name: "Arjun Mehta",
    role: "Advanced Guitar Student",
  },
  {
    quote:
      "The holistic approach at ROAN — combining music, arts, and technology — creates an unparalleled learning environment.",
    name: "Priya Sharma",
    role: "Parent of Student",
  },
  {
    quote:
      "Best decision I made for my musical journey. The examination system and certification process is so professional.",
    name: "Rahul Verma",
    role: "Certified Alumni",
  },
]

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const branchesRef = useRef<HTMLDivElement>(null)
  const [contactLoading, setContactLoading] = useState(false)

  async function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setContactLoading(true)
    const form = new FormData(e.currentTarget)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          branch: form.get("branch"),
          message: form.get("message"),
        }),
      })

      if (!res.ok) throw new Error("Failed to send message")

      toast.success("Message sent successfully! We'll get back to you soon.")
      e.currentTarget.reset()
    } catch {
      toast.error("Failed to send message. Please try again.")
    } finally {
      setContactLoading(false)
    }
  }

  return (
    <>
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-roan-navy via-roan-navy/80 to-roan-navy" />
        <HeroScene />

        <div className="absolute inset-0 bg-gradient-to-r from-roan-navy via-transparent to-roan-navy opacity-60" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-roan-gold bg-roan-gold/10 rounded-full border border-roan-gold/20 mb-6">
              Multi-Branch Organization
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-8xl font-display font-bold mb-6 leading-tight"
          >
            <span className="text-gradient-white">Where Passion</span>
            <br />
            <span className="text-gradient">Meets Excellence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-roan-slate max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            ROAN is a premier multi-branch organization dedicated to nurturing talent across music,
            culinary arts, gaming, and adventure — empowering individuals to excel in their chosen
            path.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/guitar-classes"
              className="group px-8 py-4 bg-roan-gold text-roan-navy font-semibold rounded-full hover:bg-roan-gold-light transition-all duration-300 hover:shadow-xl hover:shadow-roan-gold/20 flex items-center gap-2"
            >
              Explore Guitar Academy
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#branches"
              className="px-8 py-4 text-roan-cream border border-roan-border rounded-full hover:bg-white/5 transition-all duration-300"
            >
              All Branches
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-roan-gold animate-bounce" />
        </motion.div>
      </section>

      <section id="branches" ref={branchesRef} className="relative py-32 bg-roan-charcoal">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-roan-gold text-sm font-medium tracking-widest uppercase">
                Our Ecosystem
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-roan-cream mt-3">
                Explore Our <span className="text-gradient">Branches</span>
              </h2>
              <p className="text-roan-slate mt-4 max-w-2xl mx-auto">
                Four distinct verticals under the ROAN umbrella, each crafted with the same
                commitment to excellence.
              </p>
            </div>
          </SectionReveal>

          <StaggerChildren>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {branches.map((branch) => (
                <StaggerItem key={branch.name}>
                  <BranchCard {...branch} />
                </StaggerItem>
              ))}
            </div>
          </StaggerChildren>
        </div>
      </section>

      <section className="relative py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-roan-navy via-roan-navy to-roan-charcoal" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SectionReveal>
              <div>
                <span className="text-roan-gold text-sm font-medium tracking-widest uppercase">
                  Our Story
                </span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-roan-cream mt-3 mb-6">
                  About <span className="text-gradient">ROAN</span>
                </h2>
                <div className="space-y-4 text-roan-slate leading-relaxed">
                  <p>
                    ROAN was founded with a singular vision — to create an ecosystem where talent is
                    identified, nurtured, and transformed into excellence. What started as a guitar
                    academy has blossomed into a multi-branch organization spanning music education,
                    culinary arts, gaming, and adventure.
                  </p>
                  <p>
                    Our flagship branch, ROAN Guitar Academy, has produced hundreds of skilled
                    musicians who now perform, teach, and create music professionally. With a
                    structured curriculum, certified faculty, and a robust examination system
                    recognized by affiliated universities, we set the standard for music education.
                  </p>
                  <p>
                    As we expand into new verticals, our commitment remains unchanged: provide
                    world-class education, authentic experiences, and a platform for individuals to
                    discover and hone their passions.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-8 mt-10">
                  {[
                    { value: "500+", label: "Students" },
                    { value: "15+", label: "Years" },
                    { value: "100%", label: "Pass Rate" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="text-3xl font-display font-bold text-gradient">
                        {stat.value}
                      </div>
                      <div className="text-sm text-roan-slate mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </SectionReveal>

            <SectionReveal>
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-roan-gold/20 to-transparent p-1">
                  <div className="w-full h-full rounded-2xl bg-roan-card flex items-center justify-center">
                    <div className="text-center p-12">
                      <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-roan-gold to-roan-gold-dark flex items-center justify-center mb-6">
                        <span className="text-roan-navy font-bold text-4xl">R</span>
                      </div>
                      <p className="text-roan-slate italic">
                        &quot;Empowering passions, transforming lives — that&apos;s the ROAN
                        promise.&quot;
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full bg-roan-gold/10 blur-3xl" />
                <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-roan-gold/10 blur-2xl" />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section className="relative py-32 bg-roan-charcoal">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-roan-gold text-sm font-medium tracking-widest uppercase">
                Testimonials
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-roan-cream mt-3">
                What People <span className="text-gradient">Say</span>
              </h2>
            </div>
          </SectionReveal>

          <StaggerChildren>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <StaggerItem key={i}>
                  <div className="glass rounded-2xl p-8 h-full flex flex-col">
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} className="fill-roan-gold text-roan-gold" />
                      ))}
                    </div>
                    <p className="text-roan-slate leading-relaxed flex-1 italic">
                      &quot;{t.quote}&quot;
                    </p>
                    <div className="mt-6 pt-6 border-t border-roan-border">
                      <div className="font-medium text-roan-cream">{t.name}</div>
                      <div className="text-sm text-roan-slate">{t.role}</div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerChildren>
        </div>
      </section>

      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-roan-gold text-sm font-medium tracking-widest uppercase">
                Get In Touch
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-roan-cream mt-3">
                Let&apos;s Start Your <span className="text-gradient">Journey</span>
              </h2>
              <p className="text-roan-slate mt-4 max-w-2xl mx-auto">
                Ready to begin? Reach out to us and we&apos;ll help you find the perfect path.
              </p>
            </div>
          </SectionReveal>

          <div className="max-w-3xl mx-auto">
            <div className="glass rounded-2xl p-8 md:p-12">
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors"
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="Your Email"
                    className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors"
                  />
                </div>
                <select
                  name="branch"
                  className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors"
                >
                  <option value="">Select Branch</option>
                  <option value="guitar">Guitar Academy</option>
                  <option value="sufiaana">Sufiaana Rasoi</option>
                  <option value="infy-x">Infy-X</option>
                  <option value="xplore">Xplore Trails</option>
                </select>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Your Message"
                  className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors resize-none"
                />
                <button
                  type="submit"
                  disabled={contactLoading}
                  className="w-full px-8 py-4 bg-roan-gold text-roan-navy font-semibold rounded-xl hover:bg-roan-gold-light transition-all duration-300 hover:shadow-lg hover:shadow-roan-gold/20 disabled:opacity-50"
                >
                  {contactLoading ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
