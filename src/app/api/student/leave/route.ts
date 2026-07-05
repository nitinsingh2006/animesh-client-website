import { enforceSameOrigin, handleApiError, parseJson, requireApiRole } from "@/lib/api"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import { z } from "zod"

const leaveSchema = z
  .object({
    startDate: z.coerce.date(),
    endDate: z.coerce.date(),
    reason: z.string().trim().min(10).max(1_000),
  })
  .refine((value) => value.endDate >= value.startDate, {
    message: "End date must be on or after start date",
    path: ["endDate"],
  })

export async function GET() {
  const { session, error } = await requireApiRole(["STUDENT"])
  if (error) return error
  try {
    const student = await prisma.student.findUnique({
      where: { userId: session.user.id },
      select: { id: true },
    })
    const requests = student
      ? await prisma.leaveRequest.findMany({
          where: { studentId: student.id },
          orderBy: { createdAt: "desc" },
        })
      : []
    return NextResponse.json({ requests })
  } catch (error) {
    return handleApiError(error, "Failed to fetch leave requests")
  }
}

export async function POST(request: Request) {
  const originError = enforceSameOrigin(request)
  if (originError) return originError
  const { session, error } = await requireApiRole(["STUDENT"])
  if (error) return error
  const parsed = await parseJson(request, leaveSchema)
  if (parsed.error) return parsed.error

  try {
    const student = await prisma.student.findUnique({
      where: { userId: session.user.id },
      select: { id: true },
    })
    if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 })
    const leave = await prisma.leaveRequest.create({
      data: { studentId: student.id, ...parsed.data },
    })
    return NextResponse.json({ leave }, { status: 201 })
  } catch (error) {
    return handleApiError(error, "Failed to create leave request")
  }
}
