import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { logError, requireApiRole } from "@/lib/api"

export async function GET() {
  const { session, error } = await requireApiRole(["STUDENT"])
  if (error) return error

  try {
    const student = await prisma.student.findUnique({
      where: { userId: session.user.id },
      select: {
        id: true,
        enrollmentNo: true,
        batch: true,
        _count: {
          select: {
            attendances: true,
            certificates: true,
            examApplications: true,
            fees: { where: { status: "PENDING" } },
            enrollments: { where: { status: "ACTIVE" } },
          },
        },
      },
    })

    if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 })

    const presentCount = await prisma.attendance.count({
      where: { studentId: student.id, status: "PRESENT" },
    })

    const totalClasses = student._count.attendances
    const attendancePct = totalClasses > 0 ? Math.round((presentCount / totalClasses) * 100) : 0

    return NextResponse.json({
      enrolledCourses: student._count.enrollments,
      upcomingExams: student._count.examApplications,
      attendancePct,
      certificates: student._count.certificates,
      pendingFees: student._count.fees,
      enrollmentNo: student.enrollmentNo,
      batch: student.batch,
    })
  } catch (err) {
    logError("dashboard", err)
    return NextResponse.json({ error: "Failed to fetch dashboard" }, { status: 500 })
  }
}
