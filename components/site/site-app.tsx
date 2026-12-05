"use client"

import { useCallback, useEffect, useState } from "react"
import type { SiteData } from "@/lib/types"
import type { PageKey } from "@/lib/site-utils"
import { NAV_ITEMS } from "@/lib/site-utils"
import { SiteHeader } from "./site-header"
import { SiteFooter } from "./site-footer"
import { ToastProvider } from "./toast"
import { HomePage } from "./pages/home-page"
import { AboutPage } from "./pages/about-page"
import { DemoPage } from "./pages/demo-page"
import { CatalogPage } from "./pages/catalog-page"
import { PricingPage } from "./pages/pricing-page"
import { ContactPage } from "./pages/contact-page"

const VALID = new Set<string>(NAV_ITEMS.map((n) => n.key))

export function SiteApp({ data }: { data: SiteData }) {
  const [page, setPage] = useState<PageKey>("home")

  useEffect(() => {
    const fromHash = window.location.hash.replace("#", "")
    if (VALID.has(fromHash)) setPage(fromHash as PageKey)
    const onHash = () => {
      const h = window.location.hash.replace("#", "")
      if (VALID.has(h)) setPage(h as PageKey)
    }
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  const navigate = useCallback((next: PageKey) => {
    setPage(next)
    if (window.location.hash !== `#${next}`) history.replaceState(null, "", next === "home" ? "/" : `#${next}`)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  return (
    <ToastProvider>
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 -left-32 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-amber-600/10 blur-3xl" />
      </div>
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-chrome-300 z-50" />

      <SiteHeader data={data} page={page} onNavigate={navigate} />

      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {page === "home" && <HomePage data={data} onNavigate={navigate} />}
        {page === "about" && <AboutPage data={data} />}
        {page === "demo" && <DemoPage data={data} />}
        {page === "catalog" && <CatalogPage data={data} />}
        {page === "pricing" && <PricingPage data={data} onNavigate={navigate} />}
        {page === "contact" && <ContactPage data={data} />}
      </main>

      <SiteFooter data={data} onNavigate={navigate} />
    </ToastProvider>
  )
}
