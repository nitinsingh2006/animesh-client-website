import { auth } from "@/lib/auth"
import type { AppRole } from "@/lib/roles"
import { NextResponse } from "next/server"
import type { ZodType } from "zod"

type RateEntry = { count: number; resetAt: number }

const rateLimitStore = new Map<string, RateEntry>()

export function apiError(message: string, status: number, details?: unknown) {
  return NextResponse.json(
    { error: message, ...(details ? { details } : {}) },
    { status, headers: { "Cache-Control": "no-store" } },
  )
}

export async function requireApiRole(roles?: AppRole[]) {
  const session = await auth()
  if (!session?.user?.id) {
    return { session: null, error: apiError("Authentication required", 401) }
  }
  if (roles && !roles.includes(session.user.role)) {
    return { session: null, error: apiError("Insufficient permissions", 403) }
  }
  return { session, error: null }
}

export async function parseJson<T>(request: Request, schema: ZodType<T>) {
  let input: unknown
  try {
    input = await request.json()
  } catch {
    return { data: null, error: apiError("Invalid JSON body", 400) }
  }

  const result = schema.safeParse(input)
  if (!result.success) {
    return {
      data: null,
      error: apiError("Validation failed", 422, result.error.flatten()),
    }
  }
  return { data: result.data, error: null }
}

export function enforceSameOrigin(request: Request) {
  const origin = request.headers.get("origin")
  if (!origin) return null

  const requestUrl = new URL(request.url)
  const originUrl = new URL(origin)
  if (originUrl.host !== requestUrl.host || originUrl.protocol !== requestUrl.protocol) {
    return apiError("Cross-origin mutation rejected", 403)
  }
  return null
}

export function enforceRateLimit(request: Request, scope: string, limit = 30, windowMs = 60_000) {
  const forwarded = request.headers.get("x-forwarded-for")
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local"
  const key = `${scope}:${ip}`
  const now = Date.now()
  const current = rateLimitStore.get(key)

  if (!current || current.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs })
    return null
  }
  if (current.count >= limit) {
    return apiError("Too many requests", 429)
  }
  current.count += 1
  return null
}

export function handleApiError(error: unknown, fallback: string) {
  if (process.env.NODE_ENV !== "production") {
    console.error(`[api] ${fallback}`, error)
  }
  return apiError(fallback, 500)
}
