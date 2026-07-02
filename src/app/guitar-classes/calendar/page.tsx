"use client"

import { SectionReveal, StaggerChildren, StaggerItem } from "@/components/section-reveal"

const events = [
  { date: "15 Jul 2026", title: "Semester 1 Exams Begin", type: "Exam", desc: "Theory and practical examinations for Semester 1 students." },
  { date: "30 Jul 2026", title: "Summer Break", type: "Holiday", desc: "Annual summer break for all students." },
  { date: "15 Aug 2026", title: "Independence Day Celebration", type: "Event", desc: "Special performance and celebration at the academy." },
  { date: "01 Sep 2026", title: "New Session Begins", type: "Event", desc: "Registration and orientation for the new academic session." },
  { date: "15 Sep 2026", title: "Mid-Term Assessments", type: "Exam", desc: "Mid-term evaluations for all active courses." },
  { date: "02 Oct 2026", title: "Gandhi Jayanti", type: "Holiday", desc: "Academy closed." },
  { date: "01 Nov 2026", title: "Diwali Break", type: "Holiday", desc: "Diwali holidays for all students and staff." },
  { date: "15 Dec 2026", title: "Annual Concert", type: "Event", desc: "Annual student performance showcase." },
]

const typeColors: Record<string, string> = {
  Exam: "border-roan-gold bg-roan-gold/10 text-roan-gold",
  Holiday: "border-emerald-500 bg-emerald-500/10 text-emerald-400",
  Event: "border-blue-500 bg-blue-500/10 text-blue-400",
}

export default function CalendarPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <span className="text-roan-gold text-sm font-medium tracking-widest uppercase">Academic Calendar</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-roan-cream mt-3 mb-10">
            Academic <span className="text-gradient">Calendar</span>
          </h1>
        </SectionReveal>

        <StaggerChildren>
          <div className="space-y-4">
            {events.map((event, i) => (
              <StaggerItem key={i}>
                <div className="glass rounded-xl p-5 flex items-start gap-5 group hover:border-roan-gold/30 transition-all">
                  <div className="text-center min-w-[80px]">
                    <div className="text-xs text-roan-slate">{event.date.split(" ")[1]} {event.date.split(" ")[2]}</div>
                    <div className="text-2xl font-display font-bold text-roan-cream">{event.date.split(" ")[0]}</div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-roan-cream">{event.title}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${typeColors[event.type] || typeColors.Event}`}>
                        {event.type}
                      </span>
                    </div>
                    <p className="text-sm text-roan-slate">{event.desc}</p>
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
