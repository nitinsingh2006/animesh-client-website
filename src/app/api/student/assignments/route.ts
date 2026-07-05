import { prisma } from "@/lib/prisma"
import { enforceSameOrigin, handleApiError, parseJson, requireApiRole } from "@/lib/api"
import { NextResponse } from "next/server"
import { z } from "zod"

const submissionSchema = z
  .object({
    assignmentId: z.string().cuid(),
    content: z.string().trim().max(10_000).optional(),
    fileUrl: z.string().url().optional(),
  })
  .refine((value) => value.content || value.fileUrl, {
    message: "Submission content or a file URL is required",
  })

export async function GET() {
  const { session, error } = await requireApiRole(["STUDENT"])
  if (error) return error

  try {
    const student = await prisma.student.findUnique({
      where: { userId: session.user.id },
      include: { enrollments: { where: { status: "ACTIVE" } } },
    })
    if (!student) return NextResponse.json({ assignments: [] })

    const courseIds = student.enrollments.map((enrollment) => enrollment.courseId)
    const assignments = await prisma.assignment.findMany({
      where: { courseId: { in: courseIds }, isPublished: true },
      include: {
        subject: { select: { name: true, code: true } },
        faculty: { include: { user: { select: { name: true } } } },
        submissions: { where: { studentId: student.id } },
      },
      orderBy: { dueAt: "asc" },
    })
    return NextResponse.json({ assignments })
  } catch (error) {
    return handleApiError(error, "Failed to fetch assignments")
  }
}

export async function POST(request: Request) {
  const originError = enforceSameOrigin(request)
  if (originError) return originError
  const { session, error } = await requireApiRole(["STUDENT"])
  if (error) return error
  const parsed = await parseJson(request, submissionSchema)
  if (parsed.error) return parsed.error

  try {
    const student = await prisma.student.findUnique({
      where: { userId: session.user.id },
      include: { enrollments: { where: { status: "ACTIVE" } } },
    })
    if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 })

    const assignment = await prisma.assignment.findFirst({
      where: {
        id: parsed.data.assignmentId,
        isPublished: true,
        courseId: { in: student.enrollments.map((item) => item.courseId) },
      },
    })
    if (!assignment) return NextResponse.json({ error: "Assignment not found" }, { status: 404 })

    const submission = await prisma.assignmentSubmission.upsert({
      where: {
        assignmentId_studentId: {
          assignmentId: assignment.id,
          studentId: student.id,
        },
      },
      update: {
        content: parsed.data.content,
        fileUrl: parsed.data.fileUrl,
        status: "SUBMITTED",
        submittedAt: new Date(),
      },
      create: {
        assignmentId: assignment.id,
        studentId: student.id,
        content: parsed.data.content,
        fileUrl: parsed.data.fileUrl,
      },
    })
    return NextResponse.json({ submission }, { status: 201 })
  } catch (error) {
    return handleApiError(error, "Failed to submit assignment")
  }
}
