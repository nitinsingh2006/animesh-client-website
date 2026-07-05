"use client"

import { useEffect } from "react"
import { AlertTriangle, RefreshCw, LogOut } from "lucide-react"
import { signOut } from "next-auth/react"

export default function PortalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("[portal-error]", error)
  }, [error])

  return (
    <div className="min-h-screen bg-roan-navy flex items-center justify-center p-4">
      <div className="glass rounded-2xl p-12 max-w-md w-full text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-red-500/10 flex items-center justify-center mb-6">
          <AlertTriangle size={32} className="text-red-400" />
        </div>
        <h1 className="text-2xl font-display font-bold text-roan-cream mb-2">Portal Error</h1>
        <p className="text-roan-slate text-sm mb-8">
          Something went wrong in the portal. Try refreshing or logging in again.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="px-6 py-3 bg-roan-gold text-roan-navy font-medium rounded-xl hover:bg-roan-gold-light transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
          <button
            onClick={() => signOut({ callbackUrl: "/guitar-classes/login" })}
            className="px-6 py-3 border border-roan-border text-roan-cream rounded-xl hover:bg-white/5 transition-all flex items-center justify-center gap-2"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  )
}
