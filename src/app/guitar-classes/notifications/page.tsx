"use client"

import { useState } from "react"
import { SectionReveal, StaggerChildren, StaggerItem } from "@/components/section-reveal"
import { Bell, Megaphone, CalendarCheck, AlertTriangle } from "lucide-react"

const notifications = [
  { id: 1, title: "Semester 1 Examination Schedule Released", category: "Exam", date: "10 Jul 2026", content: "The examination schedule for Semester 1 has been released. Please check your portals for the detailed timetable." },
  { id: 2, title: "Fee Payment Deadline Extended", category: "Fee", date: "05 Jul 2026", content: "The deadline for semester fee payment has been extended to 20th July 2026." },
  { id: 3, title: "Annual Day Concert Auditions", category: "Event", date: "01 Jul 2026", content: "Auditions for the annual day concert will be held on 10th July. Interested students please register." },
  { id: 4, title: "Summer Break Announcement", category: "General", date: "25 Jun 2026", content: "Summer break will commence from 30th July to 15th August. All students are advised to plan accordingly." },
  { id: 5, title: "New Course Launch: Advanced Jazz Guitar", category: "General", date: "20 Jun 2026", content: "We are excited to announce our new Advanced Jazz Guitar course starting from August 2026." },
]

const categoryIcons: Record<string, React.ReactNode> = {
  Exam: <CalendarCheck size={16} />,
  Fee: <AlertTriangle size={16} />,
  Event: <Megaphone size={16} />,
  General: <Bell size={16} />,
}

export default function NotificationsPage() {
  const [activeFilter, setActiveFilter] = useState("All")

  const filtered = activeFilter === "All" ? notifications : notifications.filter((n) => n.category === activeFilter)
  const categories = ["All", ...new Set(notifications.map((n) => n.category))]

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <span className="text-roan-gold text-sm font-medium tracking-widest uppercase">Notices</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-roan-cream mt-3 mb-6">
            Notifications & <span className="text-gradient">Updates</span>
          </h1>
        </SectionReveal>

        <SectionReveal>
          <div className="flex gap-2 mb-8 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 text-sm rounded-full transition-all ${
                  activeFilter === cat
                    ? "bg-roan-gold text-roan-navy font-medium"
                    : "bg-white/5 text-roan-slate hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </SectionReveal>

        <StaggerChildren>
          <div className="space-y-4">
            {filtered.map((n) => (
              <StaggerItem key={n.id}>
                <div className="glass rounded-xl p-6 group hover:border-roan-gold/30 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-roan-gold/10 flex items-center justify-center flex-shrink-0">
                      {categoryIcons[n.category]}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-semibold text-roan-cream">{n.title}</h3>
                        <span className="text-xs text-roan-gold">{n.date}</span>
                      </div>
                      <p className="text-sm text-roan-slate">{n.content}</p>
                    </div>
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
