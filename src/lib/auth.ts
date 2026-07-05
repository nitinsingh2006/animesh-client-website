import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import bcrypt from "bcryptjs"
import { prisma } from "./prisma"
import { generateEnrollmentNo } from "./utils"
import { enabledOAuthProviders } from "./oauth"
import { isAppRole } from "./roles"

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma as never),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/guitar-classes/login",
  },
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string },
        })

        if (!user || !user.password) return null
        if (!user.isActive) return null

        const isValid = await bcrypt.compare(credentials.password as string, user.password)
        if (!isValid) return null

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          image: user.image,
        }
      },
    }),
    ...enabledOAuthProviders,
  ],
  callbacks: {
    async signIn({ user }) {
      if (!user.id) return false
      const databaseUser = await prisma.user.findUnique({
        where: { id: user.id },
        select: { isActive: true },
      })
      return databaseUser?.isActive !== false
    },
    async redirect({ url, baseUrl }) {
      if (url.startsWith("/")) return new URL(url, baseUrl).toString()
      if (new URL(url).origin === new URL(baseUrl).origin) return url
      return baseUrl
    },
    async jwt({ token, user, trigger }) {
      if (user) {
        token.id = user.id
        token.role = isAppRole(user.role) ? user.role : "STUDENT"
      }
      if ((trigger === "update" || !isAppRole(token.role)) && token.sub) {
        const databaseUser = await prisma.user.findUnique({
          where: { id: token.sub },
          select: { role: true, isActive: true },
        })
        if (databaseUser?.isActive) token.role = databaseUser.role
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = isAppRole(token.role) ? token.role : "STUDENT"
        session.user.id = token.id as string
      }
      return session
    },
  },
  events: {
    async createUser({ user }) {
      if (!user.id) return
      const existingStudent = await prisma.student.findUnique({
        where: { userId: user.id },
        select: { id: true },
      })
      if (existingStudent) return

      const userCount = await prisma.student.count()
      await prisma.student.create({
        data: {
          userId: user.id,
          enrollmentNo: generateEnrollmentNo(new Date().getFullYear(), userCount + 1),
        },
      })
    },
  },
})
