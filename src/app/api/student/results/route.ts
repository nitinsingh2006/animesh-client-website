import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { logError, requireApiRole } from "@/lib/api"

export async function GET() {
  const { session, error } = await requireApiRole(["STUDENT"])
  if (error) return error

  try {
    const student = await prisma.student.findUnique({
      where: { userId: session.user.id },
      select: { id: true },
    })
    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 })
    }

    const results = await prisma.result.findMany({
      where: { studentId: student.id },
      include: {
        exam: {
          select: {
            name: true,
            totalMarks: true,
            type: true,
            semester: { select: { name: true, order: true } },
          },
        },
      },
      orderBy: { exam: { semester: { order: "asc" } } },
    })

    const grouped: Record<
      string,
      {
        semester: string
        subjects: {
          examName: string
          type: string
          marks: number | null
          total: number
          grade: string | null
          status: string
          percentage: number
        }[]
      }
    > = {}

    for (const r of results) {
      const semName = r.exam.semester.name
      if (!grouped[semName]) {
        grouped[semName] = { semester: semName, subjects: [] }
      }
      grouped[semName].subjects.push({
        examName: r.exam.name,
        type: r.exam.type,
        marks: r.marks,
        total: r.exam.totalMarks,
        grade: r.grade,
        status: r.status,
        percentage: r.marks ? Math.round((r.marks / r.exam.totalMarks) * 100) : 0,
      })
    }

    return NextResponse.json({ semesters: Object.values(grouped) })
  } catch (err) {
    logError("results", err)
    return NextResponse.json({ error: "Failed to fetch results" }, { status: 500 })
  }
}
