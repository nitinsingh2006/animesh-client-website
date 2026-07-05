import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { enforceRateLimit, handleApiError, logError, parseJson, requireApiRole } from "@/lib/api"
import { z } from "zod"

const profileUpdateSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  phone: z
    .string()
    .trim()
    .regex(/^[+()\-\s\d]{10,20}$/)
    .optional(),
  address: z.string().trim().max(500).optional(),
  dateOfBirth: z.coerce.date().optional(),
})

export async function GET() {
  const { session, error } = await requireApiRole(["STUDENT"])
  if (error) return error

  try {
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        image: true,
        role: true,
        student: {
          select: {
            id: true,
            enrollmentNo: true,
            batch: true,
            dateOfBirth: true,
            address: true,
            photoUrl: true,
            enrollments: {
              select: {
                course: { select: { name: true } },
                semester: { select: { name: true } },
                status: true,
              },
            },
          },
        },
      },
    })

    if (!user?.student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 })
    }

    return NextResponse.json(user)
  } catch (err) {
    logError("profile", err)
    return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 })
  }
}

export async function PATCH(request: Request) {
  const { session, error } = await requireApiRole(["STUDENT"])
  if (error) return error

  const rateError = enforceRateLimit(request, "profile-update", 10, 60_000)
  if (rateError) return rateError

  const parsed = await parseJson(request, profileUpdateSchema)
  if (parsed.error) return parsed.error

  try {
    const { name, phone, address, dateOfBirth } = parsed.data

    const userData: Record<string, unknown> = {}
    if (name !== undefined) userData.name = name
    if (phone !== undefined) userData.phone = phone

    if (Object.keys(userData).length > 0) {
      await prisma.user.update({
        where: { id: session.user.id },
        data: userData,
      })
    }

    if (address !== undefined || dateOfBirth !== undefined) {
      const studentData: Record<string, unknown> = {}
      if (address !== undefined) studentData.address = address
      if (dateOfBirth !== undefined) studentData.dateOfBirth = dateOfBirth

      await prisma.student.update({
        where: { userId: session.user.id },
        data: studentData,
      })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    return handleApiError(err, "Failed to update profile")
  }
}
