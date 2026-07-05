import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { z } from "zod"
import { enforceRateLimit, enforceSameOrigin, handleApiError, parseJson } from "@/lib/api"

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email(),
  subject: z.string().trim().max(150).optional(),
  branch: z.string().trim().max(80).optional(),
  message: z.string().trim().min(10).max(5_000),
})

export async function POST(req: Request) {
  const originError = enforceSameOrigin(req)
  if (originError) return originError
  const rateError = enforceRateLimit(req, "contact", 5, 10 * 60_000)
  if (rateError) return rateError
  const parsed = await parseJson(req, contactSchema)
  if (parsed.error) return parsed.error

  try {
    await prisma.contactMessage.create({
      data: parsed.data,
    })

    return NextResponse.json({ success: true, message: "Message sent successfully!" })
  } catch (error) {
    return handleApiError(error, "Failed to send message")
  }
}
