import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"
import { generateEnrollmentNo } from "@/lib/utils"
import { z } from "zod"
import { enforceRateLimit, enforceSameOrigin, handleApiError, parseJson } from "@/lib/api"

const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email(),
  phone: z
    .string()
    .trim()
    .regex(/^[+()\-\s\d]{10,20}$/, "Invalid phone number"),
  password: z
    .string()
    .min(10)
    .max(128)
    .regex(/[A-Za-z]/, "Password must contain a letter")
    .regex(/\d/, "Password must contain a number"),
})

export async function POST(req: Request) {
  const originError = enforceSameOrigin(req)
  if (originError) return originError
  const rateError = enforceRateLimit(req, "register", 5, 15 * 60_000)
  if (rateError) return rateError
  const parsed = await parseJson(req, registerSchema)
  if (parsed.error) return parsed.error

  try {
    const { name, email, password, phone } = parsed.data

    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 })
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
    return handleApiError(error, "Registration failed")
  }
}
