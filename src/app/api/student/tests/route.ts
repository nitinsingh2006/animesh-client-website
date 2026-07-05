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
      orderBy: { createdAt: "desc" },
    })

    const tests = assessments.map((a) => ({
      id: a.id,
      subject: a.subject.name,
      type: a.type,
      marks: a.marks,
      maxMarks: a.maxMarks,
      percentage: Math.round((a.marks / a.maxMarks) * 100),
      date: a.createdAt,
    }))

    return NextResponse.json({ tests })
  } catch {
    return NextResponse.json({ error: "Failed to fetch tests" }, { status: 500 })
  }
}
