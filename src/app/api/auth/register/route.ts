import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"
import { generateEnrollmentNo } from "@/lib/utils"

export async function POST(req: Request) {
  try {
    const { name, email, password, phone } = await req.json()

    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 })
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const userCount = await prisma.student.count()
    const enrollmentNo = generateEnrollmentNo(new Date().getFullYear(), userCount + 1)

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phone,
        role: "STUDENT",
        student: {
          create: {
            enrollmentNo,
          },
        },
      },
    })

    return NextResponse.json({
      id: user.id,
      email: user.email,
      name: user.name,
      enrollmentNo,
    })
  } catch (error) {
    return NextResponse.json({ error: "Registration failed" }, { status: 500 })
  }
}
