import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(req: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const month = searchParams.get("month")
  const year = searchParams.get("year")

  try {
    const student = await prisma.student.findUnique({ where: { userId: session.user.id } })
    if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 })

    const where: { studentId: string; date?: { gte: Date; lt: Date } } = { studentId: student.id }
    if (month && year) {
      const m = parseInt(month) - 1
      const y = parseInt(year)
      where.date = {
        gte: new Date(y, m, 1),
        lt: new Date(y, m + 1, 1),
      }
    }

    const attendances = await prisma.attendance.findMany({
      where,
      orderBy: { date: "asc" },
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
  } catch {
    return NextResponse.json({ error: "Failed to fetch attendance" }, { status: 500 })
  }
}
