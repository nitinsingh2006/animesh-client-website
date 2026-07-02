"use client"

import { Suspense, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { signIn } from "next-auth/react"
import { SectionReveal } from "@/components/section-reveal"
import { toast } from "sonner"

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const form = new FormData(e.currentTarget)

    try {
      const result = await signIn("credentials", {
        email: form.get("email"),
        password: form.get("password"),
        redirect: false,
      })

      if (result?.error) throw new Error("Invalid email or password")

      toast.success("Login successful!")
      const callbackUrl = searchParams.get("callbackUrl") || "/guitar-classes/portal/student"
      router.push(callbackUrl)
      router.refresh()
    } catch (err: any) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="glass rounded-2xl p-8">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="text-sm text-roan-slate mb-1.5 block">Email</label>
          <input name="email" type="email" required className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors" placeholder="your@email.com" />
        </div>
        <div>
          <label className="text-sm text-roan-slate mb-1.5 block">Password</label>
          <input name="password" type="password" required className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors" placeholder="Enter your password" />
        </div>
        <button type="submit" disabled={loading} className="w-full px-8 py-3.5 bg-roan-gold text-roan-navy font-semibold rounded-xl hover:bg-roan-gold-light transition-all duration-300 disabled:opacity-50">
          {loading ? "Signing In..." : "Sign In"}
        </button>
      </form>

      <div className="mt-6 text-center text-sm text-roan-slate">
        Don't have an account?{" "}
        <Link href="/guitar-classes/register" className="text-roan-gold hover:underline">Register here</Link>
      </div>

      <div className="mt-4 pt-4 border-t border-roan-border text-xs text-roan-slate text-center space-y-1">
        <p>Demo Accounts:</p>
        <p>Student: student@roan.com / password123</p>
        <p>Admin: admin@roan.com / password123</p>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen flex items-center">
      <div className="max-w-md mx-auto px-4 w-full">
        <SectionReveal>
          <div className="text-center mb-8">
            <h1 className="text-3xl font-display font-bold text-roan-cream">Welcome <span className="text-gradient">Back</span></h1>
            <p className="text-roan-slate mt-2 text-sm">Sign in to access your portal.</p>
          </div>

          <Suspense fallback={<div className="glass rounded-2xl p-8 text-center text-roan-slate">Loading...</div>}>
            <LoginForm />
          </Suspense>
        </SectionReveal>
      </div>
    </div>
  )
}
