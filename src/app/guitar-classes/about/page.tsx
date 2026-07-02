"use client"

import { SectionReveal } from "@/components/section-reveal"
import { Award, Users, Music, GraduationCap } from "lucide-react"

const stats = [
  { icon: Users, value: "500+", label: "Students" },
  { icon: Music, value: "15+", label: "Expert Faculty" },
  { icon: Award, value: "98%", label: "Success Rate" },
  { icon: GraduationCap, value: "10+", label: "Affiliated Universities" },
]

export default function AboutGuitarPage() {
  return (
    <div className="pt-24 pb-20">
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <SectionReveal>
            <span className="text-roan-gold text-sm font-medium tracking-widest uppercase">About</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-roan-cream mt-3 mb-6">
              ROAN Guitar <span className="text-gradient">Academy</span>
            </h1>
            <div className="text-roan-slate space-y-4 leading-relaxed">
              <p>
                ROAN Guitar Academy is the flagship branch of the ROAN organization, established with a mission to provide world-class guitar education. With over 15 years of excellence, we have nurtured hundreds of musicians who have gone on to perform, teach, and create music professionally.
              </p>
              <p>
                Our curriculum is meticulously designed to take students from absolute beginners to advanced performers. We offer both online and offline classes, flexible scheduling, and a supportive learning environment.
              </p>
              <p>
                Our faculty comprises certified musicians with years of performance and teaching experience. Each instructor brings unique expertise in various genres including classical, rock, blues, jazz, and contemporary.
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {stats.map((s) => (
              <SectionReveal key={s.label}>
                <div className="glass rounded-xl p-6 text-center">
                  <s.icon size={24} className="text-roan-gold mx-auto mb-3" />
                  <div className="text-2xl font-display font-bold text-gradient">{s.value}</div>
                  <div className="text-sm text-roan-slate mt-1">{s.label}</div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
