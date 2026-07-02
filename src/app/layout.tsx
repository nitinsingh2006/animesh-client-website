import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Toaster } from "sonner"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
})

export const metadata: Metadata = {
  title: "ROAN | Multi-Branch Organization",
  description: "ROAN - A multi-branch organization encompassing Guitar Academy, Culinary Arts, Gaming Studio, and Adventure Trails.",
  keywords: ["ROAN", "Guitar Classes", "Music Academy", "Sufiaana Rasoi", "Infy-X", "Xplore Trails"],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#0F1A30",
              border: "1px solid rgba(200, 168, 78, 0.15)",
              color: "#F5F0E8",
            },
          }}
        />
      </body>
    </html>
  )
}
