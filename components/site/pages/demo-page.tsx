"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { createIcons, icons } from "lucide"
import { MessageCircle } from "lucide-react"
import type { SiteData } from "@/lib/types"
import { DEMO_MODULES } from "@/lib/demo-modules"
import { buildWaUrl } from "@/lib/site-utils"
import { createDemoState, handleDemoClick, renderDemoSubView } from "@/components/demo/demo-engine"
import { useToast, type ToastType } from "../toast"

const TABS = [
  { key: "pos", code: "A • DY-01 s/d DY-06", title: "POS, Stok & Pembukuan" },
  { key: "hr", code: "B • DY-11 s/d DY-17", title: "HRIS, Absensi GPS & Gaji" },
  { key: "eservice", code: "C • DY-18 s/d DY-24", title: "Pelayanan Publik & Warga" },
  { key: "executive", code: "D • DY-25 s/d DY-44", title: "Executive BI, CRM & LMS" },
]

export function DemoPage({ data }: { data: SiteData }) {
  const toast = useToast()
  const [active, setActive] = useState("pos")
  const [menuIdx, setMenuIdx] = useState(0)
  const [version, setVersion] = useState(0)
  const demoState = useRef(createDemoState())
  const viewRef = useRef<HTMLDivElement>(null)

  const mod = DEMO_MODULES[active] ?? DEMO_MODULES.pos
  const activeMenuName = mod.menus[menuIdx] ?? mod.menus[0]

  // Static demo markup (no user/CMS input) rendered by the ported engine.
  useLayoutEffect(() => {
    const el = viewRef.current
    if (!el) return
    el.innerHTML = renderDemoSubView(demoState.current, active, menuIdx, mod)
    createIcons({ icons, root: el, attrs: { "aria-hidden": "true" } })
  }, [active, menuIdx, mod, version])

  useEffect(() => {
    const el = viewRef.current
    if (!el) return
    const onClick = (e: MouseEvent) => {
      const result = handleDemoClick(demoState.current, e.target as HTMLElement)
      if (!result) return
      if (result.rerender) setVersion((v) => v + 1)
      if (result.toast) toast(result.toast[0], result.toast[1] as ToastType)
    }
    el.addEventListener("click", onClick)
    return () => el.removeEventListener("click", onClick)
  }, [toast])

  return (
    <div className="flex flex-col gap-8 page-enter">
      <div className="border-b border-white/10 pb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-400">03 • Gambaran Visual Sub-Menu Utama Aplikasi V91</span>
        <h1 className="text-3xl sm:text-4xl font-black text-white mt-1 text-balance">
          Simulasi Interaktif <span className="text-gold-metallic">26 Tampilan Sub-Menu</span>
        </h1>
        <p className="text-xs sm:text-sm text-chrome-300 mt-2 max-w-2xl leading-relaxed">
          Klik setiap kategori dan sub-menu di sebelah kiri untuk mencoba simulasi nyata dengan tampilan UI/UX yang berbeda dan data demo
          realistis. Seluruh modul 100% dapat dikustomisasi sesuai logo &amp; SOP perusahaan Anda.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3" role="tablist" aria-label="Kategori demo">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={active === t.key}
            onClick={() => {
              setActive(t.key)
              setMenuIdx(0)
            }}
            className={`p-4 rounded-2xl border text-left transition-all ${
              active === t.key
                ? "bg-gold-500/20 border-gold-400 text-white shadow-lg shadow-gold-500/10"
                : "bg-navy-900/70 border-white/10 text-chrome-300 hover:border-gold-400/40"
            }`}
          >
            <div className="text-[11px] font-bold text-gold-400">{t.code}</div>
            <div className="text-sm font-bold mt-1">{t.title}</div>
          </button>
        ))}
      </div>

      <div className="rounded-3xl overflow-hidden border border-gold-400/35 bg-navy-900 shadow-2xl">
        <div className="bg-navy-950 px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-400/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={data.images.logo} alt="" className="h-6 w-auto object-contain ml-2" />
            <span className="text-xs font-extrabold tracking-wider text-gold-300">{mod.header}</span>
          </div>
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[11px] text-chrome-300">{mod.badge}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <aside className="lg:col-span-3 bg-navy-950/60 border-b lg:border-b-0 lg:border-r border-white/10 p-4 flex flex-col gap-1.5">
            <div className="text-[10px] font-bold uppercase tracking-widest text-chrome-400 px-2 pb-1">Struktur Sub-Menu ({mod.menus.length})</div>
            {mod.menus.map((m, idx) => (
              <button
                key={m}
                type="button"
                onClick={() => setMenuIdx(idx)}
                aria-current={idx === menuIdx ? "true" : undefined}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium flex items-center justify-between gap-2 transition-all ${
                  idx === menuIdx ? "bg-gold-500/20 text-gold-300 border border-gold-400/40 font-bold" : "text-chrome-300 hover:bg-white/5"
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${idx === menuIdx ? "bg-gold-400" : "bg-chrome-400/40"}`} />
                  <span className="truncate">{m}</span>
                </span>
                <span className="text-[10px] opacity-60">{idx + 1}</span>
              </button>
            ))}
          </aside>

          <div className="lg:col-span-9 p-5 sm:p-7 flex flex-col gap-5 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <div className="text-[11px] text-gold-400 font-bold uppercase tracking-wider">Simulasi Modul Aktif: {activeMenuName}</div>
                <h2 className="text-lg font-bold text-white mt-0.5">
                  {mod.header} ({mod.code})
                </h2>
              </div>
              <a
                href={buildWaUrl(
                  data.brand.whatsappLink,
                  `Halo V91, saya tertarik melihat demo langsung untuk modul ${mod.header} - ${activeMenuName} (${mod.code}).`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Minta Demo Modul Ini</span>
              </a>
            </div>

            <div key={`${active}-${menuIdx}`} ref={viewRef} className="space-y-4 page-enter" />

            <div className="rounded-xl bg-gold-500/10 border border-gold-400/25 p-4 text-xs text-chrome-200 leading-relaxed">{mod.note}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
