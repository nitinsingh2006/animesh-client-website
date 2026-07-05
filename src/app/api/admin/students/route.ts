import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { generateEnrollmentNo } from "@/lib/utils"
import bcrypt from "bcryptjs"

export async function GET() {
  const session = await auth()
  if (!session?.user || session.user.role !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const students = await prisma.student.findMany({
      include: {
        user: { select: { name: true, email: true, phone: true, isActive: true } },
        enrollments: { include: { course: true } },
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json({ students })
  } catch {
    return NextResponse.json({ error: "Failed to fetch students" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user || session.user.role !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { name, email, phone, password } = await req.json()

    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json({ error: "Email already exists" }, { status: 400 })
    }

    const hashedPassword = await bcrypt.hash(password || "password123", 12)
    const userCount = await prisma.student.count()
    const enrollmentNo = generateEnrollmentNo(new Date().getFullYear(), userCount + 1)

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phone,
        role: "STUDENT",
        student: { create: { enrollmentNo } },
      },
    })

    return NextResponse.json({ success: true, user })
  } catch {
    return NextResponse.json({ error: "Failed to create student" }, { status: 500 })
  }
}
