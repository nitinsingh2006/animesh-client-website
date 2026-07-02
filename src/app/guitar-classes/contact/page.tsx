"use client"

import { SectionReveal } from "@/components/section-reveal"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactGuitarPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-roan-gold text-sm font-medium tracking-widest uppercase">Contact</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-roan-cream mt-3 mb-4">Get In <span className="text-gradient">Touch</span></h1>
            <p className="text-roan-slate max-w-2xl mx-auto">Reach out to ROAN Guitar Academy for admissions, inquiries, or any assistance.</p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <SectionReveal>
            <div className="glass rounded-2xl p-8 md:p-12">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="text" placeholder="Your Name" className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors" />
                  <input type="email" placeholder="Your Email" className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors" />
                </div>
                <select className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-slate focus:outline-none focus:border-roan-gold/50">
                  <option value="">Select Course</option>
                  <option value="beginner">Beginner Guitar</option>
                  <option value="intermediate">Intermediate Guitar</option>
                  <option value="advanced">Advanced Guitar</option>
                  <option value="electric">Electric Guitar</option>
                </select>
                <textarea rows={4} placeholder="Your Message" className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors resize-none" />
                <button type="submit" className="w-full px-8 py-4 bg-roan-gold text-roan-navy font-semibold rounded-xl hover:bg-roan-gold-light transition-all duration-300">Send Message</button>
              </form>
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="space-y-6">
              {[
                { icon: MapPin, label: "Address", value: "123, ROAN Guitar Academy, Your City - 000000" },
                { icon: Phone, label: "Phone", value: "+91 98765 43210" },
                { icon: Mail, label: "Email", value: "guitar@roan.ac.in" },
                { icon: Clock, label: "Hours", value: "Mon - Sat: 9:00 AM - 7:00 PM" },
              ].map((item) => (
                <div key={item.label} className="glass rounded-xl p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-roan-gold/10 flex items-center justify-center flex-shrink-0">
                    <item.icon size={20} className="text-roan-gold" />
                  </div>
                  <div>
                    <div className="text-sm text-roan-slate">{item.label}</div>
                    <div className="text-roan-cream font-medium mt-1">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </div>
    </div>
  )
}
