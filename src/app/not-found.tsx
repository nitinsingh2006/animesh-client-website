import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-roan-navy flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-display font-bold text-gradient mb-4">404</div>
        <h1 className="text-2xl font-display font-bold text-roan-cream mb-2">Page not found</h1>
        <p className="text-roan-slate mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex px-8 py-4 bg-roan-gold text-roan-navy font-semibold rounded-xl hover:bg-roan-gold-light transition-all"
        >
          Go Home
        </Link>
      </div>
    </div>
  )
}
