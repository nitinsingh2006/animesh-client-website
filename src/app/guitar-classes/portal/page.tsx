import { auth } from "@/lib/auth"
import { getRoleHome } from "@/lib/roles"
import { redirect } from "next/navigation"

export default async function PortalPage() {
  const session = await auth()
  redirect(getRoleHome(session?.user?.role))
}
