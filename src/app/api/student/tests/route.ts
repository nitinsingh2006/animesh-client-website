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
      include: { subject: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
    })

    const tests = assessments.map((a) => ({
      id: a.id,
      subject: a.subject.name,
      type: a.type,
      marks: a.marks,
      maxMarks: a.maxMarks,
      percentage: Math.round((a.marks / a.maxMarks) * 100),
      date: a.createdAt.toISOString(),
    }))

    return NextResponse.json({ tests })
  } catch (err) {
    logError("tests", err)
    return NextResponse.json({ error: "Failed to fetch tests" }, { status: 500 })
  }
}
