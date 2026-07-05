import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { logError, requireApiRole, createAuditLog } from "@/lib/api"

export async function GET() {
  const { error } = await requireApiRole(["SUPER_ADMIN"])
  if (error) return error

  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        phone: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json({ users })
  } catch (err) {
    logError("admin-users", err)
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 })
  }
}

export async function PATCH(req: Request) {
  const { session, error } = await requireApiRole(["SUPER_ADMIN"])
  if (error) return error

  try {
    const body = await req.json()
    const { id, isActive, name, role } = body

    if (!id || typeof id !== "string") {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    const updateData: Record<string, unknown> = {}
    if (typeof isActive === "boolean") updateData.isActive = isActive
    if (name !== undefined) updateData.name = name
    if (role !== undefined) updateData.role = role

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json({ error: "No fields to update" }, { status: 400 })
    }

    await prisma.user.update({ where: { id }, data: updateData as never })

    await createAuditLog({
      userId: session.user.id,
      action: "UPDATE_USER",
      entity: "User",
      entityId: id,
      details: JSON.stringify(updateData),
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    logError("admin-users-patch", err)
    return NextResponse.json({ error: "Failed to update user" }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const { session, error } = await requireApiRole(["SUPER_ADMIN"])
  if (error) return error

  try {
    const { searchParams } = new URL(req.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    await prisma.user.update({
      where: { id },
      data: { isActive: false },
    })

    await createAuditLog({
      userId: session.user.id,
      action: "DEACTIVATE_USER",
      entity: "User",
      entityId: id,
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    logError("admin-users-delete", err)
    return NextResponse.json({ error: "Failed to deactivate user" }, { status: 500 })
  }
}
