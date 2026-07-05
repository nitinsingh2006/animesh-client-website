"use client"

import { useEffect } from "react"
import Lenis from "@studio-freight/lenis"
import Link from "next/link"
import { Music, ArrowLeft } from "lucide-react"
import { SessionProvider } from "next-auth/react"

export default function GuitarClassesLayout({ children }: { children: React.ReactNode }) {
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
    <SessionProvider>
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-roan-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/" className="text-roan-slate hover:text-roan-cream transition-colors">
                <ArrowLeft size={18} />
              </Link>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-roan-gold to-roan-gold-dark flex items-center justify-center">
                <Music size={14} className="text-roan-navy" />
              </div>
              <span className="font-display font-bold text-roan-cream">ROAN Guitar Academy</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/guitar-classes"
                className="text-sm text-roan-slate hover:text-roan-cream transition-colors"
              >
                Home
              </Link>
              <Link
                href="/guitar-classes/about"
                className="text-sm text-roan-slate hover:text-roan-cream transition-colors"
              >
                About
              </Link>
              <Link
                href="/guitar-classes/courses"
                className="text-sm text-roan-slate hover:text-roan-cream transition-colors"
              >
                Courses
              </Link>
              <Link
                href="/guitar-classes/calendar"
                className="text-sm text-roan-slate hover:text-roan-cream transition-colors"
              >
                Calendar
              </Link>
              <Link
                href="/guitar-classes/notifications"
                className="text-sm text-roan-slate hover:text-roan-cream transition-colors"
              >
                Notices
              </Link>
              <Link
                href="/guitar-classes/contact"
                className="text-sm text-roan-slate hover:text-roan-cream transition-colors"
              >
                Contact
              </Link>
              <Link
                href="/guitar-classes/portal/student"
                className="px-4 py-2 text-sm font-medium text-roan-navy bg-roan-gold rounded-full hover:bg-roan-gold-light transition-all"
              >
                Student Portal
              </Link>
            </nav>
          </div>
        </div>
      </header>
      <main className="min-h-screen pt-16">{children}</main>
      <footer className="bg-roan-charcoal border-t border-roan-border py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-roan-slate">
          &copy; {new Date().getFullYear()} ROAN Guitar Academy. All rights reserved.
        </div>
      </footer>
    </SessionProvider>
  )
}
