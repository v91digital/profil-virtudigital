"use client"

import { useState } from "react"
import { Menu, MessageCircle, X } from "lucide-react"
import type { SiteData } from "@/lib/types"
import { NAV_ITEMS, buildWaUrl, type PageKey } from "@/lib/site-utils"

type Props = { data: SiteData; page: PageKey; onNavigate: (p: PageKey) => void }

export function SiteHeader({ data, page, onNavigate }: Props) {
  const [open, setOpen] = useState(false)
  const go = (p: PageKey) => {
    setOpen(false)
    onNavigate(p)
  }

  return (
    <header className="sticky top-1 z-40 mx-auto w-full px-3 sm:px-6 pt-2">
      <nav
        aria-label="Navigasi utama"
        className="max-w-7xl mx-auto rounded-2xl bg-navy-900/85 backdrop-blur-xl border border-gold-400/20 shadow-2xl shadow-black/40 px-4 py-2.5 flex items-center justify-between gap-3"
      >
        <button type="button" onClick={() => go("home")} className="flex items-center gap-3 text-left group focus:outline-none">
          {/* eslint-disable-next-line @next/next/no-img-element -- CMS-controlled URL may be any host */}
          <img
            src={data.images.logo}
            alt={`Logo ${data.brand.shortName}`}
            className="h-10 w-auto object-contain animate-logo-glow transition-transform duration-300 group-hover:scale-105"
          />
          <div className="hidden sm:block leading-tight">
            <div className="text-sm font-extrabold tracking-wider text-gold-metallic">{data.brand.shortName}</div>
            <div className="text-[11px] text-chrome-400 tracking-widest uppercase">Digital Solution</div>
          </div>
        </button>

        <div className="hidden lg:flex items-center gap-1.5">
          {NAV_ITEMS.map((n) => (
            <button
              key={n.key}
              type="button"
              onClick={() => go(n.key)}
              aria-current={page === n.key ? "page" : undefined}
              className={`nav-btn ${page === n.key ? "active" : ""} px-3.5 py-2 rounded-xl text-sm font-medium border border-transparent text-chrome-200 hover:text-gold-300 hover:bg-white/5 transition-all`}
            >
              {n.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={buildWaUrl(data.brand.whatsappLink)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold px-4 py-2 rounded-xl text-xs sm:text-sm inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Konsultasi Gratis</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            className="lg:hidden p-2 rounded-xl border border-white/15 text-chrome-200 hover:text-gold-300"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden max-w-7xl mx-auto mt-2 rounded-2xl bg-navy-900/95 backdrop-blur-xl border border-gold-400/20 p-3 flex flex-col gap-1">
          {NAV_ITEMS.map((n) => (
            <button
              key={n.key}
              type="button"
              onClick={() => go(n.key)}
              className={`nav-btn ${page === n.key ? "active" : ""} px-3 py-2.5 rounded-xl text-sm font-medium border border-transparent text-left text-chrome-200`}
            >
              {n.label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
