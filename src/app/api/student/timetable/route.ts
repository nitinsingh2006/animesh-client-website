import { handleApiError, requireApiRole } from "@/lib/api"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET() {
  const { session, error } = await requireApiRole(["STUDENT"])
  if (error) return error
  try {
    const student = await prisma.student.findUnique({
      where: { userId: session.user.id },
      include: { enrollments: { where: { status: "ACTIVE" } } },
    })
    const semesterIds =
      student?.enrollments
        .map((item) => item.semesterId)
        .filter((id): id is string => Boolean(id)) ?? []
    const entries = await prisma.timetableEntry.findMany({
      where: { semesterId: { in: semesterIds }, isActive: true },
      include: {
        subject: { select: { name: true, code: true } },
        faculty: { include: { user: { select: { name: true } } } },
      },
      orderBy: [{ dayOfWeek: "asc" }, { startTime: "asc" }],
    })
    return NextResponse.json({ entries })
  } catch (error) {
    return handleApiError(error, "Failed to fetch timetable")
  }
}
