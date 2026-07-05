import { enforceSameOrigin, handleApiError, parseJson, requireApiRole } from "@/lib/api"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import { z } from "zod"

const complaintSchema = z.object({
  category: z.string().trim().min(2).max(50),
  subject: z.string().trim().min(4).max(150),
  description: z.string().trim().min(20).max(5_000),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]).default("MEDIUM"),
})

export async function GET() {
  const { session, error } = await requireApiRole(["STUDENT"])
  if (error) return error
  try {
    const complaints = await prisma.complaint.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
    })
    return NextResponse.json({ complaints })
  } catch (error) {
    return handleApiError(error, "Failed to fetch complaints")
  }
}

export async function POST(request: Request) {
  const originError = enforceSameOrigin(request)
  if (originError) return originError
  const { session, error } = await requireApiRole(["STUDENT"])
  if (error) return error
  const parsed = await parseJson(request, complaintSchema)
  if (parsed.error) return parsed.error
  try {
    const complaint = await prisma.complaint.create({
      data: { userId: session.user.id, ...parsed.data },
    })
    return NextResponse.json({ complaint }, { status: 201 })
  } catch (error) {
    return handleApiError(error, "Failed to create complaint")
  }
}
