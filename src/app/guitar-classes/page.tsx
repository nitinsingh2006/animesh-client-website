"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Music, Award, Users, BookOpen, ChevronDown } from "lucide-react"
import { SectionReveal, StaggerChildren, StaggerItem } from "@/components/section-reveal"

const highlights = [
  {
    icon: Music,
    title: "Expert Faculty",
    desc: "Learn from certified musicians with years of performance and teaching experience.",
  },
  {
    icon: BookOpen,
    title: "Structured Curriculum",
    desc: "Beginner to advanced levels with a comprehensive, university-affiliated syllabus.",
  },
  {
    icon: Award,
    title: "Certification",
    desc: "Get recognized certifications with unique verification IDs and QR codes.",
  },
  {
    icon: Users,
    title: "Community",
    desc: "Join a vibrant community of musicians, performers, and music enthusiasts.",
  },
]

const courses = [
  {
    name: "Beginner Guitar",
    level: "Beginner",
    duration: "6 Months",
    fee: "₹15,000",
    description:
      "Perfect for absolute beginners. Learn basic chords, strumming patterns, and your first songs.",
  },
  {
    name: "Intermediate Guitar",
    level: "Intermediate",
    duration: "6 Months",
    fee: "₹20,000",
    description: "Advanced techniques, music theory, fingerstyle, and improvisation.",
  },
  {
    name: "Advanced Guitar",
    level: "Advanced",
    duration: "12 Months",
    fee: "₹35,000",
    description: "Master-level training. Performance, composition, and professional preparation.",
  },
  {
    name: "Electric Guitar",
    level: "All Levels",
    duration: "6 Months",
    fee: "₹22,000",
    description: "Rock, blues, and metal. Techniques, effects, and lead guitar mastery.",
  },
]

export default function GuitarClassesHome() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-b from-roan-navy via-roan-navy to-roan-charcoal">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-roan-gold bg-roan-gold/10 rounded-full border border-roan-gold/20 mb-6">
              ROAN Guitar Academy
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-display font-bold mb-6"
          >
            <span className="text-gradient-white">Master the</span>
            <br />
            <span className="text-gradient">Guitar</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-roan-slate max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            From your first chord to your first concert — ROAN Guitar Academy provides world-class
            music education with certified faculty, structured curriculum, and university-affiliated
            certification.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/guitar-classes/courses"
              className="group px-8 py-4 bg-roan-gold text-roan-navy font-semibold rounded-full hover:bg-roan-gold-light transition-all duration-300 flex items-center gap-2"
            >
              View Courses{" "}
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/guitar-classes/register"
              className="px-8 py-4 text-roan-cream border border-roan-border rounded-full hover:bg-white/5 transition-all duration-300"
            >
              Enroll Now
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

      {/* Highlights */}
      <section className="py-24 bg-roan-charcoal">
        <div className="max-w-7xl mx-auto px-4">
          <SectionReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-roan-cream">
                Why <span className="text-gradient">ROAN Guitar</span>?
              </h2>
            </div>
          </SectionReveal>
          <StaggerChildren>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {highlights.map((h) => (
                <StaggerItem key={h.title}>
                  <div className="glass rounded-2xl p-6 text-center h-full">
                    <div className="w-14 h-14 mx-auto rounded-xl bg-roan-gold/10 flex items-center justify-center mb-4">
                      <h.icon size={24} className="text-roan-gold" />
                    </div>
                    <h3 className="text-lg font-semibold text-roan-cream mb-2">{h.title}</h3>
                    <p className="text-sm text-roan-slate">{h.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerChildren>
        </div>
      </section>

      {/* Courses Preview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionReveal>
            <div className="text-center mb-16">
              <span className="text-roan-gold text-sm font-medium tracking-widest uppercase">
                Our Programs
              </span>
              <h2 className="text-4xl font-display font-bold text-roan-cream mt-3">
                Popular <span className="text-gradient">Courses</span>
              </h2>
            </div>
          </SectionReveal>
          <StaggerChildren>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {courses.map((course) => (
                <StaggerItem key={course.name}>
                  <div className="glass rounded-2xl p-6 h-full flex flex-col group hover:border-roan-gold/30 transition-all duration-500">
                    <div className="text-xs font-medium text-roan-gold tracking-wider uppercase mb-2">
                      {course.level}
                    </div>
                    <h3 className="text-xl font-display font-bold text-roan-cream mb-2">
                      {course.name}
                    </h3>
                    <p className="text-sm text-roan-slate flex-1 mb-4">{course.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-roan-border">
                      <div>
                        <div className="text-xs text-roan-slate">{course.duration}</div>
                        <div className="text-roan-gold font-semibold">{course.fee}</div>
                      </div>
                      <Link
                        href="/guitar-classes/courses"
                        className="text-roan-cream hover:text-roan-gold transition-colors"
                      >
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerChildren>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-roan-charcoal">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <SectionReveal>
            <h2 className="text-4xl font-display font-bold text-roan-cream mb-4">
              Ready to Start Your Musical Journey?
            </h2>
            <p className="text-roan-slate mb-8 max-w-2xl mx-auto">
              Join hundreds of students who have transformed their passion for music into a skill
              for life.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/guitar-classes/register"
                className="px-8 py-4 bg-roan-gold text-roan-navy font-semibold rounded-full hover:bg-roan-gold-light transition-all"
              >
                Enroll Now
              </Link>
              <Link
                href="/guitar-classes/contact"
                className="px-8 py-4 text-roan-cream border border-roan-border rounded-full hover:bg-white/5 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
