export const APP_ROLES = ["STUDENT", "FACULTY", "INSTITUTE", "UNIVERSITY", "SUPER_ADMIN"] as const

export type AppRole = (typeof APP_ROLES)[number]

export const ROLE_HOME: Record<AppRole, string> = {
  STUDENT: "/guitar-classes/portal/student",
  FACULTY: "/guitar-classes/portal/faculty",
  INSTITUTE: "/guitar-classes/portal/institute",
  UNIVERSITY: "/guitar-classes/portal/university",
  SUPER_ADMIN: "/guitar-classes/portal/admin",
}

export function isAppRole(value: unknown): value is AppRole {
  return typeof value === "string" && APP_ROLES.includes(value as AppRole)
}

export function getRoleHome(role: unknown) {
  return isAppRole(role) ? ROLE_HOME[role] : "/guitar-classes/login"
}

export function getRequiredRole(pathname: string): AppRole | null {
  for (const [role, home] of Object.entries(ROLE_HOME) as [AppRole, string][]) {
    if (pathname === home || pathname.startsWith(`${home}/`)) return role
  }
  return null
}

export function canAccessRolePath(role: unknown, pathname: string) {
  const requiredRole = getRequiredRole(pathname)
  if (!requiredRole) return true
  if (!isAppRole(role)) return false
  return role === "SUPER_ADMIN" || role === requiredRole
}
