import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { logError, requireApiRole } from "@/lib/api"

export async function GET(req: Request) {
  const { session, error } = await requireApiRole()
  if (error) return error

  const { searchParams } = new URL(req.url)
  const category = searchParams.get("category")

  try {
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { role: true },
    })

    const where: Record<string, unknown> = {
      OR: [{ isPublic: true }, { targetUserId: session.user.id }, { targetRole: user?.role }],
    }
    if (category) {
      where.category = category.toUpperCase()
    }

    const notifications = await prisma.notification.findMany({
      where: where as never,
      orderBy: { createdAt: "desc" },
      take: 50,
    })

    return NextResponse.json({ notifications })
  } catch (err) {
    logError("notifications", err)
    return NextResponse.json({ error: "Failed to fetch notifications" }, { status: 500 })
  }
}
