"use client"

import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { SectionReveal, StaggerChildren, StaggerItem } from "@/components/section-reveal"

export default function SufiaanaContact() {
  return (
    <div className="min-h-[100dvh] py-24">
      <div className="max-w-4xl mx-auto px-6">
        <SectionReveal>
          <div className="text-center mb-16">
            <span className="text-[#E67E22] text-sm font-medium tracking-widest uppercase">
              Reservations
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mt-3">
              Book Your <span className="text-[#E67E22]">Table</span>
            </h1>
            <p className="text-[#FDF6E9]/50 mt-4 max-w-2xl mx-auto">
              We accept limited reservations per day to ensure every guest receives our undivided
              attention.
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <StaggerChildren>
            <div className="space-y-8">
              <StaggerItem>
                <div className="p-6 rounded-2xl border border-[#E67E22]/10 bg-gradient-to-br from-[#2C1810] to-[#1A120B] flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#E67E22]/20 to-[#E67E22]/5 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[#E67E22]" size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-bold text-white mb-1">Location</h3>
                    <p className="text-[#FDF6E9]/50 text-sm">Phase 1, Chandigarh, Punjab, India</p>
                  </div>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="p-6 rounded-2xl border border-[#E67E22]/10 bg-gradient-to-br from-[#2C1810] to-[#1A120B] flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#E67E22]/20 to-[#E67E22]/5 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[#E67E22]" size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-bold text-white mb-1">Phone</h3>
                    <p className="text-[#FDF6E9]/50 text-sm">+91 98765 43210</p>
                  </div>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="p-6 rounded-2xl border border-[#E67E22]/10 bg-gradient-to-br from-[#2C1810] to-[#1A120B] flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#E67E22]/20 to-[#E67E22]/5 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-[#E67E22]" size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-bold text-white mb-1">Email</h3>
                    <p className="text-[#FDF6E9]/50 text-sm">hello@sufiaana.in</p>
                  </div>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="p-6 rounded-2xl border border-[#E67E22]/10 bg-gradient-to-br from-[#2C1810] to-[#1A120B] flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#E67E22]/20 to-[#E67E22]/5 flex items-center justify-center flex-shrink-0">
                    <Clock className="text-[#E67E22]" size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-bold text-white mb-1">Hours</h3>
                    <p className="text-[#FDF6E9]/50 text-sm">Lunch: 12:00 PM - 3:30 PM</p>
                    <p className="text-[#FDF6E9]/50 text-sm">Dinner: 7:00 PM - 11:30 PM</p>
                    <p className="text-[#E67E22]/70 text-xs mt-2">Closed Mondays</p>
                  </div>
                </div>
              </StaggerItem>
            </div>
          </StaggerChildren>

          <div className="p-8 rounded-2xl border border-[#E67E22]/10 bg-gradient-to-br from-[#2C1810] to-[#1A120B]">
            <h3 className="text-2xl font-display font-bold text-white mb-6">
              Request a Reservation
            </h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-4 py-3 bg-[#1A120B] border border-[#E67E22]/10 rounded-xl text-white placeholder-[#FDF6E9]/30 focus:outline-none focus:border-[#E67E22]/30 transition-colors"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 bg-[#1A120B] border border-[#E67E22]/10 rounded-xl text-white placeholder-[#FDF6E9]/30 focus:outline-none focus:border-[#E67E22]/30 transition-colors"
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 bg-[#1A120B] border border-[#E67E22]/10 rounded-xl text-white placeholder-[#FDF6E9]/30 focus:outline-none focus:border-[#E67E22]/30 transition-colors"
                  required
                />
                <select className="w-full px-4 py-3 bg-[#1A120B] border border-[#E67E22]/10 rounded-xl text-[#FDF6E9]/50 focus:outline-none focus:border-[#E67E22]/30 transition-colors">
                  <option value="">Number of Guests</option>
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5+ Guests</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="date"
                  className="w-full px-4 py-3 bg-[#1A120B] border border-[#E67E22]/10 rounded-xl text-white placeholder-[#FDF6E9]/30 focus:outline-none focus:border-[#E67E22]/30 transition-colors"
                  required
                />
                <select className="w-full px-4 py-3 bg-[#1A120B] border border-[#E67E22]/10 rounded-xl text-[#FDF6E9]/50 focus:outline-none focus:border-[#E67E22]/30 transition-colors">
                  <option value="">Select Time</option>
                  <option value="12:00">Lunch - 12:00 PM</option>
                  <option value="13:00">Lunch - 1:00 PM</option>
                  <option value="19:00">Dinner - 7:00 PM</option>
                  <option value="20:00">Dinner - 8:00 PM</option>
                  <option value="21:00">Dinner - 9:00 PM</option>
                </select>
              </div>
              <textarea
                rows={4}
                placeholder="Any special requests? (dietary preferences, celebrations, etc.)"
                className="w-full px-4 py-3 bg-[#1A120B] border border-[#E67E22]/10 rounded-xl text-white placeholder-[#FDF6E9]/30 focus:outline-none focus:border-[#E67E22]/30 transition-colors resize-none"
              />
              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-[#E67E22] to-[#D35400] text-white font-semibold rounded-full hover:shadow-lg hover:shadow-[#E67E22]/30 transition-all duration-300"
              >
                Confirm Reservation
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
