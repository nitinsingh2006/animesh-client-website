import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { generateEnrollmentNo } from "@/lib/utils"
import bcrypt from "bcryptjs"
import { createAuditLog, logError, requireApiRole } from "@/lib/api"

export async function GET() {
  const { error } = await requireApiRole(["SUPER_ADMIN"])
  if (error) return error

  try {
    const students = await prisma.student.findMany({
      select: {
        id: true,
        enrollmentNo: true,
        batch: true,
        user: { select: { name: true, email: true, phone: true, isActive: true } },
        enrollments: {
          select: { course: { select: { name: true } }, status: true },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json({ students })
  } catch (err) {
    logError("admin-students", err)
    return NextResponse.json({ error: "Failed to fetch students" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  const { session, error } = await requireApiRole(["SUPER_ADMIN"])
  if (error) return error

  try {
    const body = await req.json()
    const { name, email, phone, password } = body

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 })
    }

    const existing = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    })
    if (existing) {
      return NextResponse.json({ error: "Email already exists" }, { status: 409 })
    }

    const hashedPassword = await bcrypt.hash(password || "password123", 12)
    const userCount = await prisma.student.count()
    const enrollmentNo = generateEnrollmentNo(new Date().getFullYear(), userCount + 1)

    const created = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phone: phone || null,
        role: "STUDENT",
        student: { create: { enrollmentNo } },
      },
      select: { id: true, name: true, email: true },
    })

    await createAuditLog({
      userId: session.user.id,
      action: "CREATE_STUDENT",
      entity: "User",
      entityId: created.id,
    })

    return NextResponse.json({ success: true, user: created }, { status: 201 })
  } catch (err) {
    logError("admin-students-create", err)
    return NextResponse.json({ error: "Failed to create student" }, { status: 500 })
  }
}
