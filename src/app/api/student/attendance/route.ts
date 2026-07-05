import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { logError, requireApiRole } from "@/lib/api"

export async function GET(req: Request) {
  const { session, error } = await requireApiRole(["STUDENT"])
  if (error) return error

  const { searchParams } = new URL(req.url)
  const month = searchParams.get("month")
  const year = searchParams.get("year")

  try {
    const student = await prisma.student.findUnique({
      where: { userId: session.user.id },
      select: { id: true },
    })
    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 })
    }

    const where: Record<string, unknown> = { studentId: student.id }
    if (month && year) {
      const m = parseInt(month, 10) - 1
      const y = parseInt(year, 10)
      if (!isNaN(m) && !isNaN(y)) {
        where.date = {
          gte: new Date(y, m, 1),
          lt: new Date(y, m + 1, 1),
        }
      }
    }

    const attendances = await prisma.attendance.findMany({
      where: where as never,
      orderBy: { date: "asc" },
      select: {
        id: true,
        date: true,
        status: true,
        isVerified: true,
      },
    })

    const total = attendances.length
    const present = attendances.filter((a) => a.status === "PRESENT").length
    const absent = attendances.filter((a) => a.status === "ABSENT").length
    const leave = attendances.filter((a) => a.status === "LEAVE").length
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0

    return NextResponse.json({
      attendances,
      summary: { total, present, absent, leave, percentage },
    })
  } catch (err) {
    logError("attendance", err)
    return NextResponse.json({ error: "Failed to fetch attendance" }, { status: 500 })
  }
}
