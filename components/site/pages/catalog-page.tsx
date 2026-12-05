"use client"

import { memo, useDeferredValue, useMemo, useState } from "react"
import { ArrowUpRight, Search, SearchX } from "lucide-react"
import type { CatalogItem, SiteData } from "@/lib/types"
import { CAT_LABELS } from "@/lib/demo-modules"
import { buildWaUrl } from "@/lib/site-utils"

export function CatalogPage({ data }: { data: SiteData }) {
  const [query, setQuery] = useState("")
  const [cat, setCat] = useState("all")
  const deferredQuery = useDeferredValue(query)
  const total = data.catalog.length

  // The search <input> lives in this stable parent and is never remounted;
  // only <CatalogResults> re-renders when the filter changes, so focus and caret stay put.
  return (
    <div className="flex flex-col gap-8 page-enter">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">05 • Katalog Lengkap Layanan &amp; Estimasi Mulai Harga</span>
          <h1 className="text-3xl sm:text-4xl font-black text-white mt-1 text-balance">
            Katalog <span className="text-gold-metallic">{total} Solusi Digital</span>
          </h1>
          <p className="text-xs sm:text-sm text-chrome-300 mt-2 leading-relaxed">
            Pilih kategori atau cari modul sistem sesuai kebutuhan bisnis maupun instansi Anda. Semua estimasi bersifat fleksibel dan dapat
            dinegosiasikan.
          </p>
        </div>
        <div className="relative w-full md:w-72 shrink-0">
          <label htmlFor="catalogSearchInput" className="sr-only">
            Cari layanan
          </label>
          <Search className="w-4 h-4 text-chrome-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          <input
            id="catalogSearchInput"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari POS, HRIS, PPDB, ST-01..."
            autoComplete="off"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-900 border border-white/15 text-xs text-white placeholder-chrome-400 focus:outline-none focus:border-gold-400"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
        {Object.keys(CAT_LABELS).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={cat === key}
            onClick={() => setCat(key)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
              cat === key ? "bg-gold-500/20 border-gold-400 text-gold-300" : "bg-navy-900/70 border-white/10 text-chrome-300 hover:border-gold-400/35"
            }`}
          >
            {CAT_LABELS[key]}
          </button>
        ))}
      </div>

      <CatalogResults items={data.catalog} query={deferredQuery} cat={cat} phone={data.brand.whatsappLink} />
    </div>
  )
}

const CatalogResults = memo(function CatalogResults({
  items,
  query,
  cat,
  phone,
}: {
  items: CatalogItem[]
  query: string
  cat: string
  phone: string
}) {
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter(
      (item) =>
        (cat === "all" || item.cat === cat) &&
        (!q || item.name.toLowerCase().includes(q) || item.code.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)),
    )
  }, [items, query, cat])

  return (
    <>
      <div className="text-xs text-chrome-400" aria-live="polite">
        Menampilkan <strong className="text-gold-300">{filtered.length}</strong> dari {items.length} layanan resmi V91.
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card static-card rounded-2xl p-10 text-center flex flex-col items-center gap-2">
          <SearchX className="w-8 h-8 text-gold-400" aria-hidden="true" />
          <div className="text-sm font-bold text-white">Layanan tidak ditemukan</div>
          <p className="text-xs text-chrome-400">Coba kata kunci lain atau hubungi kami untuk pembuatan sistem 100% Custom (DY-37).</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <div key={item.code} className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-gold-500/15 border border-gold-400/35 text-[11px] font-extrabold text-gold-300">{item.code}</span>
                  <span className="text-[11px] font-bold text-emerald-300 text-right">{item.price}</span>
                </div>
                <h2 className="text-base font-bold text-white">{item.name}</h2>
                <p className="text-xs text-chrome-300 leading-relaxed">{item.desc}</p>
              </div>
              <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                <span className="text-[10px] uppercase tracking-wider text-chrome-400">{CAT_LABELS[item.cat] || item.cat}</span>
                <a
                  href={buildWaUrl(phone, `Halo V91, saya tertarik konsultasi mengenai layanan ${item.code} - ${item.name} (${item.price}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-gold-300 hover:text-gold-200 inline-flex items-center gap-1 shrink-0"
                >
                  <span>Tanya Modul</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
})
