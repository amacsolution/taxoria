import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-serif",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Taxoria - Biuro Rachunkowe | Profesjonalna Obsługa Księgowa",
  description:
    "Profesjonalne biuro rachunkowe Taxoria. Kompleksowa obsługa księgowa firm, kadry i płace, doradztwo podatkowe. Łączymy tradycyjność z nowoczesnością.",
  keywords: "biuro rachunkowe, księgowość, kadry i płace, doradztwo podatkowe, obsługa firm, Taxoria",
  authors: [{ name: "Taxoria" }],
  openGraph: {
    title: "Taxoria - Biuro Rachunkowe",
    description: "Profesjonalna obsługa księgowa firm. Łączymy tradycyjność z nowoczesnością.",
    type: "website",
    locale: "pl_PL",
  },
  robots: {
    index: true,
    follow: true,
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
