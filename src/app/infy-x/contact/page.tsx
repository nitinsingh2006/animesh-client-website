"use client"

import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { SectionReveal, StaggerChildren, StaggerItem } from "@/components/section-reveal"

export default function InfyXContact() {
  return (
    <div className="min-h-[100dvh] py-24">
      <div className="max-w-4xl mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-[#00D4FF] text-sm font-bold tracking-[0.2em] uppercase">
              Get In Touch
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mt-3 mb-6">
              Contact <span className="text-[#00D4FF]">Infy-X</span>
            </h1>
            <p className="text-white/40 max-w-2xl mx-auto">
              Have a question, partnership idea, or just want to chat? We are here.
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <StaggerChildren>
            <div className="space-y-8">
              {[
                { icon: MapPin, title: "Location", desc: "Sector 17, Chandigarh, India" },
                { icon: Phone, title: "Phone", desc: "+91 98765 43210" },
                { icon: Mail, title: "Email", desc: "hello@infy-x.com" },
                { icon: Clock, title: "Support Hours", desc: "24/7 via Discord & Email" },
              ].map((item) => (
                <StaggerItem key={item.title}>
                  <div className="p-6 rounded-2xl border border-[#00D4FF]/10 bg-gradient-to-br from-[#0A0A1A] to-[#050510] flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00D4FF]/20 to-[#00D4FF]/5 flex items-center justify-center flex-shrink-0">
                      <item.icon className="text-[#00D4FF]" size={22} />
                    </div>
                    <div>
                      <h3 className="text-lg font-display font-bold text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-white/40 text-sm">{item.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerChildren>

          <div className="p-8 rounded-2xl border border-[#00D4FF]/10 bg-gradient-to-br from-[#0A0A1A] to-[#050510]">
            <h3 className="text-2xl font-display font-bold text-white mb-6">Send a Message</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full px-4 py-3 bg-[#050510] border border-[#00D4FF]/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#00D4FF]/30 transition-colors"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 bg-[#050510] border border-[#00D4FF]/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#00D4FF]/30 transition-colors"
                  required
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                className="w-full px-4 py-3 bg-[#050510] border border-[#00D4FF]/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#00D4FF]/30 transition-colors"
                required
              />
              <textarea
                rows={4}
                placeholder="Your message..."
                className="w-full px-4 py-3 bg-[#050510] border border-[#00D4FF]/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#00D4FF]/30 transition-colors resize-none"
                required
              />
              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#0099CC] text-[#050510] font-bold rounded-full hover:shadow-lg hover:shadow-[#00D4FF]/30 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
