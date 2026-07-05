"use client"

import Lenis from "@studio-freight/lenis"
import Link from "next/link"
import { useEffect } from "react"
import { Toaster } from "sonner"
import { Flame, Utensils, ArrowUpRight } from "lucide-react"

export default function SufiaanaRasoiLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return (
    <div className="min-h-[100dvh] bg-[#1A120B] text-[#FDF6E9] font-sans selection:bg-[#E67E22] selection:text-white">
      {/* Fixed Navbar with its own branding */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#1A120B]/80 border-b border-[#E67E22]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Left: Logo */}
            <Link href="/sufiaana-rasoi" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E67E22] to-[#D35400] flex items-center justify-center shadow-lg shadow-[#E67E22]/20">
                <Flame size={20} className="text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-white text-lg leading-none tracking-wide">
                  SUFIAANA
                </span>
                <span className="text-[#E67E22] text-xs tracking-[0.2em] uppercase font-semibold">
                  Rasoi
                </span>
              </div>
            </Link>

            {/* Center Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {[
                { label: "Home", href: "/sufiaana-rasoi" },
                { label: "About", href: "/sufiaana-rasoi/about" },
                { label: "Menu", href: "/sufiaana-rasoi/menu" },
                { label: "Experience", href: "/sufiaana-rasoi/experience" },
                { label: "Testimonials", href: "/sufiaana-rasoi/testimonials" },
                { label: "Contact", href: "/sufiaana-rasoi/contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-sm text-[#FDF6E9]/60 hover:text-[#E67E22] transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#E67E22] transition-all duration-300 group-hover:w-3/4" />
                </Link>
              ))}
            </nav>

            {/* Right: Back to ROAN + Reserve */}
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm text-[#FDF6E9]/60 hover:text-[#E67E22] transition-colors"
              >
                <ArrowUpRight size={14} />
                Back to ROAN
              </Link>
              <Link
                href="/sufiaana-rasoi/contact"
                className="group relative px-6 py-2.5 bg-gradient-to-r from-[#E67E22] to-[#D35400] text-white text-sm font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-[#E67E22]/30"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Reserve Table
                  <Utensils size={14} className="transition-transform group-hover:rotate-12" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="min-h-[100dvh]">{children}</main>

      {/* Footer */}
      <footer className="bg-[#0D0805] border-t border-[#E67E22]/10">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E67E22] to-[#D35400] flex items-center justify-center">
                  <Flame size={20} className="text-white" />
                </div>
                <div>
                  <span className="font-display font-bold text-white text-lg">SUFIAANA</span>
                  <span className="block text-[#E67E22] text-xs tracking-[0.2em]">RASOI</span>
                </div>
              </div>
              <p className="text-[#FDF6E9]/50 text-sm leading-relaxed max-w-md">
                A culinary journey through the rich flavors of traditional and contemporary cuisine.
                Every dish tells a story of heritage, passion, and perfection.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {["About", "Events", "Gallery", "Careers"].map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-[#FDF6E9]/50 hover:text-[#E67E22] text-sm transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
                Contact
              </h4>
              <ul className="space-y-2.5 text-sm text-[#FDF6E9]/50">
                <li>Phase 1, Chandigarh</li>
                <li>Punjab, India</li>
                <li className="text-[#E67E22]">contact@sufiaana.in</li>
                <li>+91 98765 43210</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-[#E67E22]/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#FDF6E9]/30 text-sm">
              &copy; {new Date().getFullYear()} Sufiaana Rasoi. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-[#FDF6E9]/30">
              <Link href="#" className="hover:text-[#E67E22] transition-colors">
                Privacy
              </Link>
              <Link href="#" className="hover:text-[#E67E22] transition-colors">
                Terms
              </Link>
              <Link href="#" className="hover:text-[#E67E22] transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#1A120B",
            border: "1px solid rgba(230, 126, 34, 0.2)",
            color: "#FDF6E9",
          },
        }}
      />
    </div>
  )
}
