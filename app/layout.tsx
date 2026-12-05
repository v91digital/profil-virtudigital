import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { getSiteData } from "@/lib/content"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })

function absoluteUrl(src: string, base: URL) {
  try {
    return new URL(src, base).toString()
  } catch {
    return src
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const { brand, images } = await getSiteData()
  const base = new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  )
  const title = `${brand.fullName} — ${brand.heroHeadline} ${brand.heroSubHeadline}`.trim()
  const description = brand.tagline || brand.specialization
  const ogImage = absoluteUrl(images.hero, base)

  return {
    metadataBase: base,
    title,
    description,
    icons: { icon: images.logo },
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: brand.fullName,
      title,
      description,
      images: [{ url: ogImage, alt: brand.fullName }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  }
}

export const viewport: Viewport = {
  themeColor: "#050914",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${inter.variable} bg-background`}>
      <body className="min-h-screen flex flex-col font-sans antialiased selection:bg-gold-500/30 selection:text-gold-300">
        {children}
      </body>
    </html>
  )
}
