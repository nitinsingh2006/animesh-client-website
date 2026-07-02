"use client"

import { SectionReveal } from "@/components/section-reveal"

export default function AboutPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4">
        <SectionReveal>
          <span className="text-roan-gold text-sm font-medium tracking-widest uppercase">About</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-roan-cream mt-3 mb-6">
            About <span className="text-gradient">ROAN</span>
          </h1>
          <div className="prose prose-invert max-w-none text-roan-slate space-y-4">
            <p>
              ROAN is a premier multi-branch organization dedicated to nurturing talent across music, culinary arts, gaming, and adventure. Founded with a vision to create an ecosystem where passion meets excellence, we have grown from a single guitar academy into a diverse institution spanning multiple creative and professional domains.
            </p>
            <p>
              Our flagship branch, ROAN Guitar Academy, stands as a beacon of musical education, having produced hundreds of skilled musicians. With a curriculum designed by industry experts, certified faculty, and robust examination processes recognized by affiliated universities, we set the benchmark for quality education.
            </p>
          </div>
        </SectionReveal>
      </div>
    </div>
  )
}
