import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const student = await prisma.student.findUnique({
      where: { userId: session.user.id },
      include: {
        enrollments: {
          include: { course: true, semester: true },
        },
      },
    })
    if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 })

    const examSettings = await prisma.examSetting.findMany({
      where: { isActive: true },
      include: { course: true },
      orderBy: { formDeadline: "asc" },
    })

    const applications = await prisma.examApplication.findMany({
      where: { studentId: student.id },
      include: {
        examSetting: { include: { course: true } },
        semester: true,
      },
      orderBy: { submittedAt: "desc" },
    })

    const totalAttendances = await prisma.attendance.count({ where: { studentId: student.id } })
    const presentAttendances = await prisma.attendance.count({
      where: { studentId: student.id, status: "PRESENT" },
    })
    const attendancePct =
      totalAttendances > 0 ? Math.round((presentAttendances / totalAttendances) * 100) : 0

    const pendingFees = await prisma.fee.findMany({
      where: { studentId: student.id, status: "PENDING" },
    })

    return NextResponse.json({
      examSettings,
      applications,
      eligibility: {
        attendancePct,
        isEligible: attendancePct >= 75 && pendingFees.length === 0,
        pendingFees: pendingFees.length,
      },
    })
  } catch {
    return NextResponse.json({ error: "Failed to fetch exam form data" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  try {
    const body = await req.json()
    const { examSettingId, semesterId } = body

    if (!examSettingId) {
      return NextResponse.json({ error: "Exam setting is required" }, { status: 400 })
    }

    const student = await prisma.student.findUnique({ where: { userId: session.user.id } })
    if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 })

    const existing = await prisma.examApplication.findUnique({
      where: { studentId_examSettingId: { studentId: student.id, examSettingId } },
    })
    if (existing) {
      return NextResponse.json({ error: "Already applied for this exam" }, { status: 400 })
    }

    const application = await prisma.examApplication.create({
      data: {
        studentId: student.id,
        examSettingId,
        semesterId: semesterId || null,
        status: "APPLIED",
      },
    })

    return NextResponse.json({ success: true, application })
  } catch {
    return NextResponse.json({ error: "Failed to submit exam form" }, { status: 500 })
  }
}
