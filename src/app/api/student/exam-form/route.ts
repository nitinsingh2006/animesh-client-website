import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { enforceRateLimit, logError, requireApiRole } from "@/lib/api"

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

    const [examSettings, applications, totalAttendances, presentAttendances, pendingFees] =
      await Promise.all([
        prisma.examSetting.findMany({
          where: { isActive: true },
          include: { course: { select: { name: true, code: true } } },
          orderBy: { formDeadline: "asc" },
        }),
        prisma.examApplication.findMany({
          where: { studentId: student.id },
          include: {
            examSetting: { include: { course: { select: { name: true } } } },
            semester: { select: { name: true } },
          },
          orderBy: { submittedAt: "desc" },
        }),
        prisma.attendance.count({ where: { studentId: student.id } }),
        prisma.attendance.count({
          where: { studentId: student.id, status: "PRESENT" },
        }),
        prisma.fee.count({
          where: { studentId: student.id, status: "PENDING" },
        }),
      ])

    const attendancePct =
      totalAttendances > 0 ? Math.round((presentAttendances / totalAttendances) * 100) : 0

    return NextResponse.json({
      examSettings,
      applications,
      eligibility: {
        attendancePct,
        isEligible: attendancePct >= 75 && pendingFees === 0,
        pendingFees,
      },
    })
  } catch (err) {
    logError("exam-form", err)
    return NextResponse.json({ error: "Failed to fetch exam form data" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  const { session, error } = await requireApiRole(["STUDENT"])
  if (error) return error

  const rateError = enforceRateLimit(req, "exam-apply", 10, 60_000)
  if (rateError) return rateError

  try {
    const body = await req.json()
    const { examSettingId, semesterId } = body

    if (!examSettingId || typeof examSettingId !== "string") {
      return NextResponse.json({ error: "Exam setting ID is required" }, { status: 400 })
    }

    const student = await prisma.student.findUnique({
      where: { userId: session.user.id },
      select: { id: true },
    })
    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 })
    }

    const existing = await prisma.examApplication.findUnique({
      where: {
        studentId_examSettingId: {
          studentId: student.id,
          examSettingId,
        },
      },
      select: { id: true },
    })
    if (existing) {
      return NextResponse.json({ error: "Already applied for this exam" }, { status: 409 })
    }

    const application = await prisma.examApplication.create({
      data: {
        studentId: student.id,
        examSettingId,
        semesterId: semesterId || null,
        status: "APPLIED",
      },
    })

    return NextResponse.json({ success: true, application }, { status: 201 })
  } catch (err) {
    logError("exam-form-submit", err)
    return NextResponse.json({ error: "Failed to submit exam form" }, { status: 500 })
  }
}
