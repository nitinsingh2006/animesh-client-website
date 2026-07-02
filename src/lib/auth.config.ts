import type { NextAuthConfig } from "next-auth"

export const authConfig = {
  pages: {
    signIn: "/guitar-classes/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user
      const role = (auth?.user as any)?.role
      const path = nextUrl.pathname

      const portalPaths: Record<string, string[]> = {
        student: ["/guitar-classes/portal/student"],
        faculty: ["/guitar-classes/portal/faculty"],
        institute: ["/guitar-classes/portal/institute"],
        university: ["/guitar-classes/portal/university"],
        SUPER_ADMIN: ["/guitar-classes/portal/admin"],
      }

      for (const [roleKey, paths] of Object.entries(portalPaths)) {
        if (paths.some((p) => path.startsWith(p))) {
          if (!isLoggedIn) return false
          if (role === "SUPER_ADMIN") return true
          if (roleKey === "SUPER_ADMIN" && role !== "SUPER_ADMIN") return false
          if (role !== roleKey && role !== "SUPER_ADMIN") {
            const redirectUrl = new URL("/guitar-classes/login", nextUrl)
            redirectUrl.searchParams.set("error", "unauthorized")
            return Response.redirect(redirectUrl)
          }
          return true
        }
      }

      return true
    },
    jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role
        token.id = user.id
      }
      return token
    },
    session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as string
        session.user.id = token.id as string
      }
      return session
    },
  },
  providers: [],
} satisfies NextAuthConfig
