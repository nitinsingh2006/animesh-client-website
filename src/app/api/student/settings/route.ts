import { enforceSameOrigin, handleApiError, parseJson, requireApiRole } from "@/lib/api"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import { z } from "zod"

const settingsSchema = z.object({
  theme: z.enum(["DARK", "LIGHT", "SYSTEM"]).optional(),
  emailNotifications: z.boolean().optional(),
  pushNotifications: z.boolean().optional(),
  locale: z.string().trim().min(2).max(20).optional(),
})

export async function GET() {
  const { session, error } = await requireApiRole()
  if (error) return error
  try {
    const settings = await prisma.userSetting.upsert({
      where: { userId: session.user.id },
      update: {},
      create: { userId: session.user.id },
    })
    return NextResponse.json({ settings })
  } catch (error) {
    return handleApiError(error, "Failed to fetch settings")
  }
}

export async function PATCH(request: Request) {
  const originError = enforceSameOrigin(request)
  if (originError) return originError
  const { session, error } = await requireApiRole()
  if (error) return error
  const parsed = await parseJson(request, settingsSchema)
  if (parsed.error) return parsed.error
  try {
    const settings = await prisma.userSetting.upsert({
      where: { userId: session.user.id },
      update: parsed.data,
      create: { userId: session.user.id, ...parsed.data },
    })
    return NextResponse.json({ settings })
  } catch (error) {
    return handleApiError(error, "Failed to update settings")
  }
}
