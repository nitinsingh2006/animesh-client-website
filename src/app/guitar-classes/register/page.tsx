"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { signIn } from "next-auth/react"
import { SectionReveal } from "@/components/section-reveal"
import { toast } from "sonner"

export default function RegisterPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [enrollmentNo, setEnrollmentNo] = useState("")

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

      const result = await res.json()
      setEnrollmentNo(result.enrollmentNo)
      toast.success("Registration successful! Your enrollment number is " + result.enrollmentNo)

      const signInResult = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      })

      if (!signInResult?.error) {
        router.push("/guitar-classes/portal/student")
        router.refresh()
      } else {
        router.push("/guitar-classes/login")
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Registration failed")
    } finally {
      setLoading(false)
    }
  }

  async function handleOAuthSignIn(provider: string) {
    setLoading(true)
    try {
      await signIn(provider, { callbackUrl: "/guitar-classes/portal/student" })
    } catch {
      toast.error(`${provider} registration failed`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="pt-24 pb-20 min-h-screen flex items-center">
      <div className="max-w-md mx-auto px-4 w-full">
        <SectionReveal>
          <div className="text-center mb-8">
            <h1 className="text-3xl font-display font-bold text-roan-cream">
              Create <span className="text-gradient">Account</span>
            </h1>
            <p className="text-roan-slate mt-2 text-sm">
              Join ROAN Guitar Academy and start your musical journey.
            </p>
          </div>

          {enrollmentNo && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
              <div className="text-sm text-emerald-400">Your Enrollment Number</div>
              <div className="text-lg font-bold text-roan-cream mt-1">{enrollmentNo}</div>
            </div>
          )}

          <div className="glass rounded-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm text-roan-slate mb-1.5 block">Full Name</label>
                <input
                  name="name"
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="text-sm text-roan-slate mb-1.5 block">Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="text-sm text-roan-slate mb-1.5 block">Phone</label>
                <input
                  name="phone"
                  type="tel"
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="text-sm text-roan-slate mb-1.5 block">Password</label>
                <input
                  name="password"
                  type="password"
                  required
                  minLength={10}
                  className="w-full px-4 py-3 bg-white/5 border border-roan-border rounded-xl text-roan-cream placeholder-roan-slate focus:outline-none focus:border-roan-gold/50 transition-colors"
                  placeholder="10+ characters with letters and numbers"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full px-8 py-3.5 bg-roan-gold text-roan-navy font-semibold rounded-xl hover:bg-roan-gold-light transition-all duration-300 disabled:opacity-50"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-roan-border" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-roan-charcoal px-2 text-roan-slate">or sign up with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleOAuthSignIn("google")}
                disabled={loading}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 border border-roan-border rounded-xl text-sm text-roan-cream hover:bg-white/10 transition-all disabled:opacity-50"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Google
              </button>
              <button
                type="button"
                onClick={() => handleOAuthSignIn("github")}
                disabled={loading}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 border border-roan-border rounded-xl text-sm text-roan-cream hover:bg-white/10 transition-all disabled:opacity-50"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </button>
            </div>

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
