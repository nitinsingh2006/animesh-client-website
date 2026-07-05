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
        fees: true,
        certificates: true,
        attendances: true,
        examApplications: true,
      },
    })

    if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 })

    const totalClasses = student.attendances.length
    const presentClasses = student.attendances.filter((a) => a.status === "PRESENT").length
    const attendancePct = totalClasses > 0 ? Math.round((presentClasses / totalClasses) * 100) : 0

    const enrolledCourses = student.enrollments.filter((e) => e.status === "ACTIVE").length
    const upcomingExams = student.examApplications.filter(
      (a) => a.status === "APPLIED" || a.status === "INSTITUTE_VERIFIED",
    ).length
    const certCount = student.certificates.length
    const pendingFees = student.fees.filter((f) => f.status === "PENDING").length

    return NextResponse.json({
      enrolledCourses,
      upcomingExams,
      attendancePct,
      certificates: certCount,
      pendingFees,
      enrollmentNo: student.enrollmentNo,
      batch: student.batch,
    })
  } catch {
    return NextResponse.json({ error: "Failed to fetch dashboard" }, { status: 500 })
  }
}
