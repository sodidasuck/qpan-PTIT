import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { AuthProvider } from "@/components/AuthProvider"
import "./globals.css"

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" })

export const metadata: Metadata = {
  title: "QPAN — Giáo dục quốc phòng và an ninh",
  description:
    "Thẻ nhớ, kiểm tra trắc nghiệm và theo dõi tiến độ học tập môn Giáo dục quốc phòng và an ninh.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={inter.className} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
