import "server-only"
import { cache } from "react"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import type { AppRole } from "@/lib/roles"
import { getRoleHome } from "@/lib/roles"

export const verifySession = cache(async (roles?: AppRole[]) => {
  const session = await auth()
  if (!session?.user?.id) redirect("/guitar-classes/login")
  if (roles && !roles.includes(session.user.role)) {
    redirect(getRoleHome(session.user.role))
  }
  return session
})

export const getCurrentStudent = cache(async () => {
  const session = await verifySession(["STUDENT"])
  const student = await prisma.student.findUnique({
    where: { userId: session.user.id },
  })
  if (!student) redirect("/guitar-classes/login?error=profile")
  return student
})

export const getCurrentFaculty = cache(async () => {
  const session = await verifySession(["FACULTY"])
  const faculty = await prisma.faculty.findUnique({
    where: { userId: session.user.id },
  })
  if (!faculty) redirect("/guitar-classes/login?error=profile")
  return faculty
})
