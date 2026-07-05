import { auth } from "@/lib/auth"
import { canAccessRolePath, getRequiredRole, getRoleHome } from "@/lib/roles"
import { NextResponse } from "next/server"

function getActualOrigin(req: Request) {
  const proto = req.headers.get("x-forwarded-proto") ?? "https"
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "localhost:3000"
  return `${proto}://${host}`
}

export default auth((req) => {
  const isLoggedIn = !!req.auth
  const role = req.auth?.user?.role
  const path = req.nextUrl.pathname
  const origin = getActualOrigin(req)
  const requiredRole = getRequiredRole(path)

  if (requiredRole && !isLoggedIn) {
    const loginUrl = new URL("/guitar-classes/login", origin)
    loginUrl.searchParams.set("callbackUrl", path)
    return NextResponse.redirect(loginUrl)
  }

  if (requiredRole && !canAccessRolePath(role, path)) {
    const redirectUrl = new URL(getRoleHome(role), origin)
    redirectUrl.searchParams.set("error", "unauthorized")
    return NextResponse.redirect(redirectUrl)
  }

  if (isLoggedIn && (path === "/guitar-classes/login" || path === "/guitar-classes/register")) {
    return NextResponse.redirect(new URL(getRoleHome(role), origin))
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sufiaana-rasoi|infy-x|xplore-trails).*)",
  ],
}
