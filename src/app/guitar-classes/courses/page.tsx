"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Clock, IndianRupee, BookOpen } from "lucide-react"
import { SectionReveal, StaggerChildren, StaggerItem } from "@/components/section-reveal"

const allCourses = [
  {
    id: 1,
    name: "Beginner Acoustic Guitar",
    level: "Beginner",
    duration: "6 Months",
    fee: 15000,
    genre: "Acoustic",
    description:
      "Perfect for absolute beginners. Learn basic chords, strumming patterns, and your first songs.",
    highlights: ["No prior experience needed", "Learn 20+ songs", "Basic music theory"],
  },
  {
    id: 2,
    name: "Intermediate Guitar",
    level: "Intermediate",
    duration: "6 Months",
    fee: 20000,
    genre: "General",
    description: "Advanced techniques, music theory, fingerstyle, and improvisation.",
    highlights: ["Fingerstyle techniques", "Music theory", "Improvisation"],
  },
  {
    id: 3,
    name: "Advanced Guitar Mastery",
    level: "Advanced",
    duration: "12 Months",
    fee: 35000,
    genre: "General",
    description: "Master-level training. Performance, composition, and professional preparation.",
    highlights: ["Performance training", "Composition", "Studio recording"],
  },
  {
    id: 4,
    name: "Electric Guitar",
    level: "All Levels",
    duration: "6 Months",
    fee: 22000,
    genre: "Electric",
    description: "Rock, blues, and metal. Techniques, effects, and lead guitar mastery.",
    highlights: ["Lead techniques", "Effects & tone", "Soloing"],
  },
  {
    id: 5,
    name: "Classical Guitar",
    level: "Intermediate",
    duration: "12 Months",
    fee: 28000,
    genre: "Classical",
    description: "Fingerstyle classical guitar with sheet music reading and repertoire building.",
    highlights: ["Sheet music", "Fingerstyle", "Repertoire"],
  },
  {
    id: 6,
    name: "Songwriting & Composition",
    level: "Intermediate",
    duration: "3 Months",
    fee: 12000,
    genre: "Theory",
    description: "Learn to write your own songs, compose melodies, and arrange music.",
    highlights: ["Lyric writing", "Melody composition", "Arranging"],
  },
]

const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"]
const genres = ["All Genres", ...new Set(allCourses.map((c) => c.genre))]

export default function CoursesPage() {
  const [search, setSearch] = useState("")
  const [level, setLevel] = useState("All Levels")
  const [genre, setGenre] = useState("All Genres")

  const filtered = allCourses.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase())
    const matchLevel = level === "All Levels" || c.level === level
    const matchGenre = genre === "All Genres" || c.genre === genre
    return matchSearch && matchLevel && matchGenre
  })

  return (
    <div className="pt-24 pb-20">
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <span className="text-roan-gold text-sm font-medium tracking-widest uppercase">
              Courses
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-roan-cream mt-3 mb-6">
              Our <span className="text-gradient">Programs</span>
            </h1>
            <p className="text-roan-slate max-w-2xl mb-10">
              Choose from our range of guitar programs designed for every skill level and musical
              interest.
            </p>
          </SectionReveal>

          <SectionReveal>
            <div className="flex flex-col md:flex-row gap-4 mb-10">
              <div className="relative flex-1">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-roan-slate"
                />
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50"
                />
              </div>
              <div className="flex gap-3">
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-slate focus:outline-none focus:border-roan-gold/50"
                >
                  {levels.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
                <select
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-slate focus:outline-none focus:border-roan-gold/50"
                >
                  {genres.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </SectionReveal>

          <StaggerChildren>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filtered.map((course) => (
                  <StaggerItem key={course.id}>
                    <motion.div
                      layout
                      className="glass rounded-2xl p-6 h-full flex flex-col group hover:border-roan-gold/30 transition-all duration-500"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-medium text-roan-gold tracking-wider uppercase px-3 py-1 rounded-full bg-roan-gold/10">
                          {course.level}
                        </span>
                        <span className="text-xs text-roan-slate">{course.genre}</span>
                      </div>
                      <h3 className="text-xl font-display font-bold text-roan-cream mb-2">
                        {course.name}
                      </h3>
                      <p className="text-sm text-roan-slate flex-1 mb-4">{course.description}</p>
                      <div className="space-y-2 mb-6">
                        {course.highlights.map((h, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-roan-slate">
                            <BookOpen size={12} className="text-roan-gold" />
                            {h}
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-roan-border">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1 text-sm text-roan-slate">
                            <Clock size={14} />
                            {course.duration}
                          </div>
                          <div className="flex items-center gap-1 text-roan-gold font-semibold">
                            <IndianRupee size={14} />
                            {course.fee.toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </StaggerItem>
                ))}
              </AnimatePresence>
            </div>
          </StaggerChildren>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-roan-slate">
              No courses found matching your criteria.
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
