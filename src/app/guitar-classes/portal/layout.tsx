"use client"

import { SessionProvider } from "next-auth/react"
import PortalLayout from "@/components/portal/PortalLayout"

export default function PortalRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <PortalLayout>{children}</PortalLayout>
    </SessionProvider>
  )
}
