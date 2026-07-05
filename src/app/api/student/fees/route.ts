import { handleApiError, requireApiRole } from "@/lib/api"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET() {
  const { session, error } = await requireApiRole(["STUDENT"])
  if (error) return error
  try {
    const student = await prisma.student.findUnique({
      where: { userId: session.user.id },
      select: { id: true },
    })
    if (!student) return NextResponse.json({ fees: [], totals: { due: 0, paid: 0 } })
    const fees = await prisma.fee.findMany({
      where: { studentId: student.id },
      orderBy: [{ status: "asc" }, { dueDate: "desc" }],
    })
    const totals = fees.reduce(
      (result, fee) => {
        if (fee.status === "CLEARED") result.paid += fee.amount
        else result.due += fee.amount
        return result
      },
      { due: 0, paid: 0 },
    )
    return NextResponse.json({ fees, totals })
  } catch (error) {
    return handleApiError(error, "Failed to fetch fees")
  }
}
