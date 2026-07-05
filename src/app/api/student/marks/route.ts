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

    const assessments = await prisma.assessment.findMany({
      where: { studentId: student.id },
      include: { subject: { select: { id: true, name: true, code: true, credits: true } } },
      orderBy: { subject: { name: "asc" } },
    })

    const grouped: Record<
      string,
      {
        subject: { id: string; name: string; code: string; credits: number }
        assessments: {
          id: string
          marks: number
          maxMarks: number
          type: string
          percentage: number
        }[]
      }
    > = {}

    for (const a of assessments) {
      if (!grouped[a.subject.name]) {
        grouped[a.subject.name] = { subject: a.subject, assessments: [] }
      }
      grouped[a.subject.name].assessments.push({
        id: a.id,
        marks: a.marks,
        maxMarks: a.maxMarks,
        type: a.type,
        percentage: Math.round((a.marks / a.maxMarks) * 100),
      })
    }

    return NextResponse.json({ subjects: Object.values(grouped) })
  } catch (err) {
    logError("marks", err)
    return NextResponse.json({ error: "Failed to fetch marks" }, { status: 500 })
  }
}
