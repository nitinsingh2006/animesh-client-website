import type { Metadata, Viewport } from "next"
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

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A1628",
}

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "ROAN | Multi-Branch Organization",
    template: "%s | ROAN",
  },
  description:
    "ROAN - A premier multi-branch organization encompassing Guitar Academy, Culinary Arts, Gaming Studio, and Adventure Trails.",
  keywords: [
    "ROAN",
    "Guitar Classes",
    "Music Academy",
    "Sufiaana Rasoi",
    "Infy-X",
    "Xplore Trails",
    "Chandigarh",
  ],
  openGraph: {
    title: "ROAN | Multi-Branch Organization",
    description:
      "Where passion meets excellence — music, culinary, gaming, and adventure under one roof.",
    url: baseUrl,
    siteName: "ROAN",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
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
