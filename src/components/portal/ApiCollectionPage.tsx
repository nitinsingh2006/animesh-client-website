"use client"

import { useEffect, useState } from "react"
import { AlertCircle, Inbox } from "lucide-react"

type ApiCollectionPageProps = {
  title: string
  description: string
  endpoint: string
  collectionKey: string
}

function displayValue(value: unknown) {
  if (value === null || value === undefined || value === "") return "Not set"
  if (typeof value === "boolean") return value ? "Yes" : "No"
  if (typeof value === "object") {
    if ("name" in value && typeof value.name === "string") return value.name
    return null
  }
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}T/.test(value)) {
    return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date(value))
  }
  return String(value)
}

export default function ApiCollectionPage({
  title,
  description,
  endpoint,
  collectionKey,
}: ApiCollectionPageProps) {
  const [items, setItems] = useState<Record<string, unknown>[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const controller = new AbortController()
    void fetch(endpoint, { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        const body = await response.json()
        if (!response.ok) throw new Error(body.error || "Request failed")
        setItems(Array.isArray(body[collectionKey]) ? body[collectionKey] : [])
      })
      .catch((reason: unknown) => {
        if (reason instanceof Error && reason.name !== "AbortError") setError(reason.message)
      })
      .finally(() => setLoading(false))
    return () => controller.abort()
  }, [collectionKey, endpoint])

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-roan-cream">{title}</h1>
        <p className="mt-1 text-sm text-roan-slate">{description}</p>
      </header>

      {loading && (
        <div className="grid gap-4 md:grid-cols-2" aria-busy="true">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="h-40 animate-pulse rounded-lg bg-white/5" />
          ))}
        </div>
      )}

      {error && (
        <div className="flex items-center gap-3 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-red-300">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {!loading && !error && items.length === 0 && (
        <div className="flex min-h-52 flex-col items-center justify-center rounded-lg border border-dashed border-roan-border text-roan-slate">
          <Inbox size={28} />
          <p className="mt-3 text-sm">No records found.</p>
        </div>
      )}

      {!loading && !error && items.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item, index) => (
            <article
              key={String(item.id ?? index)}
              className="rounded-lg border border-roan-border bg-roan-card p-5"
            >
              <dl className="space-y-3">
                {Object.entries(item).map(([key, value]) => {
                  const displayed = displayValue(value)
                  if (displayed === null || key === "id") return null
                  return (
                    <div key={key} className="flex items-start justify-between gap-4">
                      <dt className="text-xs uppercase text-roan-slate">
                        {key.replace(/([A-Z])/g, " $1")}
                      </dt>
                      <dd className="text-right text-sm text-roan-cream">{displayed}</dd>
                    </div>
                  )
                })}
              </dl>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
