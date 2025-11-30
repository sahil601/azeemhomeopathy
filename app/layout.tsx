import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Lato } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
})

const lato = Lato({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Azeemhomoeopathy — Personalized Homeopathy & Holistic Wellness",
  description:
    "Luxury homeopathy clinic offering individualized remedies, premium membership resources, and expert online/in-person consultations. Book an appointment.",
  keywords: "homeopathy clinic, holistic medicine, natural remedies, wellness membership, homeopathic consultations",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
  openGraph: {
    title: "drazeemshomoeopathy Clinic — Personalized Homeopathy & Holistic Wellness",
    description:
      "Luxury homeopathy clinic offering individualized remedies, premium membership resources, and expert online/in-person consultations.",
    type: "website",
    url: "https://homioclinic.com",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "drazeemshomoeopathy Clinic - Luxury Homeopathy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "drazeemshomoeopathy Clinic — Personalized Homeopathy & Holistic Wellness",
    description: "Luxury homeopathy clinic offering individualized remedies and premium membership resources.",
    images: ["/og-image.png"],
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${lato.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
