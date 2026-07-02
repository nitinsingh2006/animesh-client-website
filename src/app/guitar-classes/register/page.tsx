"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { SectionReveal } from "@/components/section-reveal"
import { toast } from "sonner"

export default function RegisterPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const form = new FormData(e.currentTarget)
    const data = {
      name: form.get("name"),
      email: form.get("email"),
      phone: form.get("phone"),
      password: form.get("password"),
    }

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error)
      }

      toast.success("Registration successful! Please login.")
      router.push("/guitar-classes/login")
    } catch (err: any) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="pt-24 pb-20 min-h-screen flex items-center">
      <div className="max-w-md mx-auto px-4 w-full">
        <SectionReveal>
          <div className="text-center mb-8">
            <h1 className="text-3xl font-display font-bold text-roan-cream">Create <span className="text-gradient">Account</span></h1>
            <p className="text-roan-slate mt-2 text-sm">Join ROAN Guitar Academy and start your musical journey.</p>
          </div>

          <div className="glass rounded-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm text-roan-slate mb-1.5 block">Full Name</label>
                <input name="name" required className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors" placeholder="Enter your full name" />
              </div>
              <div>
                <label className="text-sm text-roan-slate mb-1.5 block">Email</label>
                <input name="email" type="email" required className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors" placeholder="your@email.com" />
              </div>
              <div>
                <label className="text-sm text-roan-slate mb-1.5 block">Phone</label>
                <input name="phone" type="tel" required className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors" placeholder="+91 98765 43210" />
              </div>
              <div>
                <label className="text-sm text-roan-slate mb-1.5 block">Password</label>
                <input name="password" type="password" required minLength={6} className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors" placeholder="Min 6 characters" />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full px-8 py-3.5 bg-roan-gold text-roan-navy font-semibold rounded-xl hover:bg-roan-gold-light transition-all duration-300 disabled:opacity-50"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-roan-slate">
              Already have an account?{" "}
              <Link href="/guitar-classes/login" className="text-roan-gold hover:underline">
                Sign In
              </Link>
            </div>
          </div>
        </SectionReveal>
      </div>
    </div>
  )
}
