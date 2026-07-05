"use client"

import { useEffect } from "react"
import { motion } from "framer-motion"
import { AlertTriangle, RefreshCw, Home } from "lucide-react"
import Link from "next/link"

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error("[root-error]", error)
  }, [error])

  return (
    <div className="min-h-screen bg-roan-navy flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-2xl p-12 max-w-md w-full text-center"
      >
        <div className="w-16 h-16 mx-auto rounded-full bg-red-500/10 flex items-center justify-center mb-6">
          <AlertTriangle size={32} className="text-red-400" />
        </div>
        <h1 className="text-2xl font-display font-bold text-roan-cream mb-2">
          Something went wrong
        </h1>
        <p className="text-roan-slate text-sm mb-8">
          An unexpected error occurred. Our team has been notified.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="px-6 py-3 bg-roan-gold text-roan-navy font-medium rounded-xl hover:bg-roan-gold-light transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
          <Link
            href="/"
            className="px-6 py-3 border border-roan-border text-roan-cream rounded-xl hover:bg-white/5 transition-all flex items-center justify-center gap-2"
          >
            <Home size={16} />
            Go Home
          </Link>
        </div>
        {error.digest && (
          <p className="text-xs text-roan-slate/50 mt-6">Error ID: {error.digest}</p>
        )}
      </motion.div>
    </div>
  )
}
