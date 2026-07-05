import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const student = await prisma.student.findUnique({ where: { userId: session.user.id } })
    if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 })

    const assessments = await prisma.assessment.findMany({
      where: { studentId: student.id },
      include: { subject: true },
      orderBy: { subject: { name: "asc" } },
    })

    const grouped: Record<
      string,
      {
        subject: (typeof assessments)[number]["subject"]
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
  } catch {
    return NextResponse.json({ error: "Failed to fetch marks" }, { status: 500 })
  }
}
