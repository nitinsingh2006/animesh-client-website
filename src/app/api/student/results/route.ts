import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const student = await prisma.student.findUnique({ where: { userId: session.user.id } })
    if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 })

    const results = await prisma.result.findMany({
      where: { studentId: student.id },
      include: {
        exam: {
          include: { semester: true },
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
        marks: r.marks,
        total: r.exam.totalMarks,
        grade: r.grade,
        status: r.status,
        percentage: r.marks ? Math.round((r.marks / r.exam.totalMarks) * 100) : 0,
      })
    }

    return NextResponse.json({ semesters: Object.values(grouped) })
  } catch {
    return NextResponse.json({ error: "Failed to fetch results" }, { status: 500 })
  }
}
