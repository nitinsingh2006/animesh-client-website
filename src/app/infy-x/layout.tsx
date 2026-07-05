"use client"

import Lenis from "@studio-freight/lenis"
import Link from "next/link"
import { useEffect } from "react"
import { Toaster } from "sonner"
import { Gamepad2, Zap, ArrowUpRight } from "lucide-react"

export default function InfyXLayout({ children }: { children: React.ReactNode }) {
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
    <div className="min-h-[100dvh] bg-[#050510] text-white font-sans selection:bg-[#00D4FF] selection:text-[#050510]">
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#050510]/80 border-b border-[#00D4FF]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/infy-x" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00D4FF] to-[#0099CC] flex items-center justify-center shadow-lg shadow-[#00D4FF]/20">
                <Gamepad2 size={20} className="text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-white text-lg leading-none tracking-[0.15em] uppercase">
                  INFY
                </span>
                <span className="text-[#00D4FF] text-[10px] tracking-[0.3em] uppercase font-bold">
                  -X
                </span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {[
                { label: "Home", href: "/infy-x" },
                { label: "About", href: "/infy-x/about" },
                { label: "Games", href: "/infy-x/games" },
                { label: "Esports", href: "/infy-x/esports" },
                { label: "Contact", href: "/infy-x/contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-sm text-white/60 hover:text-[#00D4FF] transition-colors duration-300 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#00D4FF] transition-all duration-300 group-hover:w-3/4" />
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm text-white/60 hover:text-[#00D4FF] transition-colors"
              >
                <ArrowUpRight size={14} /> Back to ROAN
              </Link>
              <Link
                href="/infy-x/contact"
                className="group relative px-6 py-2.5 bg-gradient-to-r from-[#00D4FF] to-[#0099CC] text-[#050510] text-sm font-bold rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-[#00D4FF]/30"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Play Now <Zap size={14} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="min-h-[100dvh]">{children}</main>

      <footer className="bg-[#020208] border-t border-[#00D4FF]/10">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00D4FF] to-[#0099CC] flex items-center justify-center">
                  <Gamepad2 size={20} className="text-white" />
                </div>
                <div>
                  <span className="font-display font-bold text-white text-lg">INFY</span>
                  <span className="text-[#00D4FF] text-[10px] tracking-[0.3em] font-bold"> -X</span>
                </div>
              </div>
              <p className="text-white/40 text-sm leading-relaxed max-w-md">
                Where gaming meets innovation. A dedicated gaming studio pushing the boundaries of
                interactive entertainment.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
                Platform
              </h4>
              <ul className="space-y-2.5">
                {["PC Games", "Console", "Mobile", "Cloud Gaming"].map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-white/40 hover:text-[#00D4FF] text-sm transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
                Connect
              </h4>
              <ul className="space-y-2.5 text-sm text-white/40">
                <li>Discord: discord.gg/infyx</li>
                <li>Twitter: @InfyX_Official</li>
                <li className="text-[#00D4FF]">play@infy-x.com</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-[#00D4FF]/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/20 text-sm">
              &copy; {new Date().getFullYear()} Infy-X. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-white/20">
              <Link href="#" className="hover:text-[#00D4FF] transition-colors">
                Privacy
              </Link>
              <Link href="#" className="hover:text-[#00D4FF] transition-colors">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </footer>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#050510",
            border: "1px solid rgba(0, 212, 255, 0.2)",
            color: "#fff",
          },
        }}
      />
    </div>
  )
}
