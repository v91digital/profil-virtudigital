"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  CheckCircle2,
  Copy,
  Database,
  ExternalLink,
  Image as ImageIcon,
  KeyRound,
  LogOut,
  Package,
  Plus,
  RotateCcw,
  Save,
  Settings,
  Trash2,
  Upload,
} from "lucide-react"
import type { CatalogItem, SiteData } from "@/lib/types"
import type { StorageMode } from "@/lib/content"

type TabKey = "settings" | "media" | "catalog" | "security"

const DEFAULT_IMAGES = {
  logo: "/images/logo.png",
  hero: "/images/hero.jpg",
  dashboard: "/images/dashboard.jpg",
  ecosystem: "/images/ecosystem.jpg",
}

const IMAGE_SLOTS: { key: keyof typeof DEFAULT_IMAGES; label: string; hint: string }[] = [
  { key: "logo", label: "Logo Brand (V91)", hint: "Tampil di header, footer, dan favicon (PNG/WEBP disarankan)" },
  { key: "hero", label: "Gambar Hero Command Center", hint: "Tampil di Beranda & Open Graph link WhatsApp" },
  { key: "dashboard", label: "Gambar Executive Dashboard", hint: "Tampil di kartu showcase UI/UX Beranda" },
  { key: "ecosystem", label: "Gambar Ekosistem Modular", hint: "Tampil di kartu arsitektur modular Beranda" },
]

const CAT_OPTIONS: { value: CatalogItem["cat"]; label: string }[] = [
  { value: "statis", label: "A. Digital Statis (ST)" },
  { value: "bisnis", label: "B. Bisnis & Keuangan" },
  { value: "sdm", label: "C. SDM & Karyawan" },
  { value: "publik", label: "D. Pelayanan Publik" },
  { value: "penjualan", label: "E. Penjualan & Loyalty" },
  { value: "pendidikan", label: "F. Pendidikan & Khusus" },
]

const inputClass =
  "w-full px-3.5 py-2 rounded-xl bg-navy-950/90 border border-white/15 text-sm text-white placeholder-chrome-400/50 focus:outline-none focus:border-gold-400"

export function AdminDashboard({
  initialData,
  storageMode,
  blobConfigured,
  adminUsername,
}: {
  initialData: SiteData
  storageMode: StorageMode
  blobConfigured: boolean
  adminUsername: string
}) {
  const router = useRouter()
  const [data, setData] = useState<SiteData>(initialData)
  const [tab, setTab] = useState<TabKey>("settings")
  const [saving, setSaving] = useState(false)
  const [uploadingKey, setUploadingKey] = useState<string | null>(null)
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null)
  const [catalogFilter, setCatalogFilter] = useState("")

  // Security / password hash generator state
  const [newPassword, setNewPassword] = useState("")
  const [generatedHash, setGeneratedHash] = useState("")
  const [generatingHash, setGeneratingHash] = useState(false)

  const showNotice = (type: "ok" | "err", text: string) => setNotice({ type, text })

  const saveAll = async (nextData: SiteData = data) => {
    setSaving(true)
    setNotice(null)
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brand: nextData.brand,
          images: nextData.images,
          catalog: nextData.catalog,
          pricingLevels: nextData.pricingLevels,
        }),
      })
      const json = (await res.json()) as { error?: string; data?: SiteData }
      if (!res.ok) {
        showNotice("err", json.error || "Gagal menyimpan perubahan.")
        return
      }
      if (json.data) setData(json.data)
      showNotice("ok", "Perubahan berhasil disimpan ke database & halaman publik sudah diperbarui.")
      router.refresh()
    } catch {
      showNotice("err", "Kesalahan jaringan saat menyimpan.")
    } finally {
      setSaving(false)
    }
  }

  const uploadImage = async (key: keyof typeof DEFAULT_IMAGES, file: File) => {
    setUploadingKey(key)
    setNotice(null)
    try {
      const fd = new FormData()
      fd.set("key", key)
      fd.set("file", file)
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd })
      const json = (await res.json()) as { url?: string; error?: string }
      if (!res.ok || !json.url) {
        showNotice("err", json.error || "Gagal mengunggah gambar.")
        return
      }
      const nextData: SiteData = {
        ...data,
        images: { ...data.images, [key]: json.url },
      }
      setData(nextData)
      await saveAll(nextData)
    } catch {
      showNotice("err", "Kesalahan jaringan saat mengunggah gambar.")
    } finally {
      setUploadingKey(null)
    }
  }

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" })
    router.replace("/admin/login")
    router.refresh()
  }

  const generateHash = async (e: React.FormEvent) => {
    e.preventDefault()
    setGeneratingHash(true)
    setNotice(null)
    try {
      const res = await fetch("/api/admin/hash-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword }),
      })
      const json = (await res.json()) as { hash?: string; error?: string }
      if (!res.ok || !json.hash) {
        showNotice("err", json.error || "Gagal membuat hash password.")
        return
      }
      setGeneratedHash(json.hash)
    } finally {
      setGeneratingHash(false)
    }
  }

  const filteredCatalog = data.catalog
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => {
      if (!catalogFilter.trim()) return true
      const q = catalogFilter.toLowerCase()
      return item.code.toLowerCase().includes(q) || item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)
    })

  const addCatalogItem = () => {
    const newItem: CatalogItem = {
      code: `DY-${String(data.catalog.length + 1).padStart(2, "0")}`,
      cat: "bisnis",
      name: "Modul Solusi Baru",
      desc: "Deskripsi singkat solusi digital.",
      price: "Mulai Rp 2,5 Jt",
    }
    setData({ ...data, catalog: [newItem, ...data.catalog] })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Top Bar */}
      <header className="glass-card static-card rounded-2xl p-4 sm:p-5 border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-lg sm:text-xl font-black text-white">CMS Admin — {data.brand.shortName}</h1>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 inline-flex items-center gap-1">
              <Database className="w-3 h-3" />
              {storageMode === "neon" ? "Neon Postgres" : storageMode === "local" ? "Local JSON (Dev)" : "Readonly (Butuh DATABASE_URL)"}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-400/30">
              {blobConfigured ? "Vercel Blob (Private)" : "Blob Belum Aktif"}
            </span>
          </div>
          <p className="text-xs text-chrome-400 mt-1">Login sebagai <strong className="text-chrome-200">{adminUsername}</strong></p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-xl border border-white/15 text-xs font-semibold text-chrome-200 hover:border-gold-400/50 inline-flex items-center gap-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Lihat Website
          </a>
          <button
            type="button"
            onClick={() => saveAll()}
            disabled={saving}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-navy-950 font-bold text-xs inline-flex items-center gap-1.5 hover:brightness-105 disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" />
            {saving ? "Menyimpan..." : "Simpan & Publish"}
          </button>
          <button
            type="button"
            onClick={logout}
            className="px-3.5 py-2 rounded-xl border border-red-400/30 bg-red-500/10 text-xs font-semibold text-red-200 hover:bg-red-500/20 inline-flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            Keluar
          </button>
        </div>
      </header>

      {notice && (
        <div
          className={`mb-6 rounded-2xl px-4 py-3 text-xs border flex items-center gap-2 ${
            notice.type === "ok"
              ? "bg-emerald-500/10 border-emerald-400/40 text-emerald-200"
              : "bg-red-500/10 border-red-400/40 text-red-200"
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{notice.text}</span>
        </div>
      )}

      {/* Tabs */}
      <nav className="flex flex-wrap gap-2 mb-6">
        {(
          [
            { key: "settings", label: "Pengaturan & Kontak", icon: Settings },
            { key: "media", label: "Gambar / Media", icon: ImageIcon },
            { key: "catalog", label: "Katalog & Harga", icon: Package },
            { key: "security", label: "Keamanan & Password", icon: KeyRound },
          ] as const
        ).map((item) => {
          const Icon = item.icon
          const active = tab === item.key
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold border inline-flex items-center gap-2 transition ${
                active
                  ? "bg-gold-500/20 border-gold-400 text-gold-300"
                  : "bg-navy-900/70 border-white/10 text-chrome-300 hover:border-gold-400/40"
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          )
        })}
      </nav>

      {/* Tab 1: Settings */}
      {tab === "settings" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="glass-card static-card rounded-2xl p-5 border border-white/10 flex flex-col gap-4">
            <h2 className="text-sm font-bold text-gold-300 uppercase tracking-wider">Identitas & Hero</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-chrome-300 mb-1">Nama Singkat</label>
                <input
                  className={inputClass}
                  value={data.brand.shortName}
                  onChange={(e) => setData({ ...data, brand: { ...data.brand, shortName: e.target.value } })}
                />
              </div>
              <div>
                <label className="block text-xs text-chrome-300 mb-1">Tahun Berdiri</label>
                <input
                  className={inputClass}
                  value={data.brand.foundedYear}
                  onChange={(e) => setData({ ...data, brand: { ...data.brand, foundedYear: e.target.value } })}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-chrome-300 mb-1">Nama Lengkap Perusahaan</label>
              <input
                className={inputClass}
                value={data.brand.fullName}
                onChange={(e) => setData({ ...data, brand: { ...data.brand, fullName: e.target.value } })}
              />
            </div>
            <div>
              <label className="block text-xs text-chrome-300 mb-1">Headline Hero</label>
              <input
                className={inputClass}
                value={data.brand.heroHeadline}
                onChange={(e) => setData({ ...data, brand: { ...data.brand, heroHeadline: e.target.value } })}
              />
            </div>
            <div>
              <label className="block text-xs text-chrome-300 mb-1">Sub-Headline Hero</label>
              <input
                className={inputClass}
                value={data.brand.heroSubHeadline}
                onChange={(e) => setData({ ...data, brand: { ...data.brand, heroSubHeadline: e.target.value } })}
              />
            </div>
            <div>
              <label className="block text-xs text-chrome-300 mb-1">Tagline</label>
              <textarea
                rows={2}
                className={inputClass}
                value={data.brand.tagline}
                onChange={(e) => setData({ ...data, brand: { ...data.brand, tagline: e.target.value } })}
              />
            </div>
          </section>

          <section className="glass-card static-card rounded-2xl p-5 border border-white/10 flex flex-col gap-4">
            <h2 className="text-sm font-bold text-gold-300 uppercase tracking-wider">Kontak & Profil</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-chrome-300 mb-1">WhatsApp Tampil</label>
                <input
                  className={inputClass}
                  value={data.brand.whatsappDisplay}
                  onChange={(e) => setData({ ...data, brand: { ...data.brand, whatsappDisplay: e.target.value } })}
                />
              </div>
              <div>
                <label className="block text-xs text-chrome-300 mb-1">Nomor WA CTA (628...)</label>
                <input
                  className={inputClass}
                  value={data.brand.whatsappLink}
                  onChange={(e) => setData({ ...data, brand: { ...data.brand, whatsappLink: e.target.value } })}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-chrome-300 mb-1">Email Resmi</label>
              <input
                type="email"
                className={inputClass}
                value={data.brand.email}
                onChange={(e) => setData({ ...data, brand: { ...data.brand, email: e.target.value } })}
              />
            </div>
            <div>
              <label className="block text-xs text-chrome-300 mb-1">Alamat</label>
              <input
                className={inputClass}
                value={data.brand.address}
                onChange={(e) => setData({ ...data, brand: { ...data.brand, address: e.target.value } })}
              />
            </div>
            <div>
              <label className="block text-xs text-chrome-300 mb-1">Visi</label>
              <textarea
                rows={2}
                className={inputClass}
                value={data.brand.vision}
                onChange={(e) => setData({ ...data, brand: { ...data.brand, vision: e.target.value } })}
              />
            </div>
            <div>
              <label className="block text-xs text-chrome-300 mb-1">Misi (1 baris per poin)</label>
              <textarea
                rows={4}
                className={inputClass}
                value={data.brand.missions.join("\n")}
                onChange={(e) =>
                  setData({
                    ...data,
                    brand: { ...data.brand, missions: e.target.value.split("\n").filter((v) => v.trim().length > 0) },
                  })
                }
              />
            </div>
          </section>
        </div>
      )}

      {/* Tab 2: Media */}
      {tab === "media" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {IMAGE_SLOTS.map((slot) => {
            const currentUrl = data.images[slot.key]
            const isUploading = uploadingKey === slot.key
            return (
              <div key={slot.key} className="glass-card static-card rounded-2xl p-5 border border-white/10 flex flex-col gap-4">
                <div>
                  <h2 className="text-sm font-bold text-white">{slot.label}</h2>
                  <p className="text-xs text-chrome-400 mt-0.5">{slot.hint}</p>
                </div>
                <div className="h-44 rounded-xl bg-navy-950/80 border border-white/10 overflow-hidden flex items-center justify-center p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={currentUrl} alt={slot.label} className="max-h-full max-w-full object-contain rounded-lg" />
                </div>
                <div className="text-[11px] text-chrome-400 truncate">URL: {currentUrl}</div>
                <div className="flex flex-wrap gap-2">
                  <label className="cursor-pointer px-3.5 py-2 rounded-xl bg-gold-500/20 border border-gold-400/50 text-gold-300 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-gold-500/30">
                    <Upload className="w-3.5 h-3.5" />
                    {isUploading ? "Mengunggah..." : "Upload Gambar Baru"}
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="hidden"
                      disabled={isUploading}
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) void uploadImage(slot.key, file)
                        e.currentTarget.value = ""
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setData({ ...data, images: { ...data.images, [slot.key]: DEFAULT_IMAGES[slot.key] } })}
                    className="px-3.5 py-2 rounded-xl border border-white/15 text-xs text-chrome-300 hover:border-white/30 inline-flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Default
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Tab 3: Catalog & Pricing */}
      {tab === "catalog" && (
        <div className="flex flex-col gap-8">
          {/* Pricing Levels */}
          <section className="glass-card static-card rounded-2xl p-5 border border-white/10">
            <h2 className="text-sm font-bold text-gold-300 uppercase tracking-wider mb-4">4 Paket Harga</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.pricingLevels.map((lvl, idx) => (
                <div key={lvl.id} className="rounded-xl bg-navy-950/70 border border-white/10 p-4 flex flex-col gap-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      className={inputClass}
                      value={lvl.badge}
                      onChange={(e) => {
                        const next = [...data.pricingLevels]
                        next[idx] = { ...lvl, badge: e.target.value }
                        setData({ ...data, pricingLevels: next })
                      }}
                      placeholder="Badge paket"
                    />
                    <input
                      className={inputClass}
                      value={lvl.price}
                      onChange={(e) => {
                        const next = [...data.pricingLevels]
                        next[idx] = { ...lvl, price: e.target.value }
                        setData({ ...data, pricingLevels: next })
                      }}
                      placeholder="Rentang harga"
                    />
                  </div>
                  <input
                    className={inputClass}
                    value={lvl.subtitle}
                    onChange={(e) => {
                      const next = [...data.pricingLevels]
                      next[idx] = { ...lvl, subtitle: e.target.value }
                      setData({ ...data, pricingLevels: next })
                    }}
                    placeholder="Subjudul"
                  />
                  <textarea
                    rows={3}
                    className={inputClass}
                    value={lvl.features.join("\n")}
                    onChange={(e) => {
                      const next = [...data.pricingLevels]
                      next[idx] = { ...lvl, features: e.target.value.split("\n").filter((v) => v.trim()) }
                      setData({ ...data, pricingLevels: next })
                    }}
                    placeholder="Fitur (1 baris per poin)"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Catalog Items */}
          <section className="glass-card static-card rounded-2xl p-5 border border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <h2 className="text-sm font-bold text-gold-300 uppercase tracking-wider">
                Katalog Layanan ({data.catalog.length} item)
              </h2>
              <div className="flex flex-wrap gap-2">
                <input
                  type="search"
                  value={catalogFilter}
                  onChange={(e) => setCatalogFilter(e.target.value)}
                  placeholder="Filter kode / nama..."
                  className="px-3.5 py-2 rounded-xl bg-navy-950/90 border border-white/15 text-xs text-white focus:outline-none focus:border-gold-400"
                />
                <button
                  type="button"
                  onClick={addCatalogItem}
                  className="px-3.5 py-2 rounded-xl bg-gold-500/20 border border-gold-400/50 text-gold-300 text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tambah Layanan
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3 max-h-[540px] overflow-y-auto pr-1">
              {filteredCatalog.map(({ item, index }) => (
                <div key={`${item.code}-${index}`} className="rounded-xl bg-navy-950/70 border border-white/10 p-3.5 grid grid-cols-1 md:grid-cols-12 gap-2.5 items-start">
                  <input
                    className={`${inputClass} md:col-span-2 text-xs`}
                    value={item.code}
                    onChange={(e) => {
                      const next = [...data.catalog]
                      next[index] = { ...item, code: e.target.value }
                      setData({ ...data, catalog: next })
                    }}
                  />
                  <select
                    className={`${inputClass} md:col-span-3 text-xs`}
                    value={item.cat}
                    onChange={(e) => {
                      const next = [...data.catalog]
                      next[index] = { ...item, cat: e.target.value as CatalogItem["cat"] }
                      setData({ ...data, catalog: next })
                    }}
                  >
                    {CAT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <input
                    className={`${inputClass} md:col-span-3 text-xs`}
                    value={item.name}
                    onChange={(e) => {
                      const next = [...data.catalog]
                      next[index] = { ...item, name: e.target.value }
                      setData({ ...data, catalog: next })
                    }}
                  />
                  <input
                    className={`${inputClass} md:col-span-3 text-xs`}
                    value={item.price}
                    onChange={(e) => {
                      const next = [...data.catalog]
                      next[index] = { ...item, price: e.target.value }
                      setData({ ...data, catalog: next })
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setData({ ...data, catalog: data.catalog.filter((_, i) => i !== index) })}
                    className="md:col-span-1 py-2 rounded-xl border border-red-400/30 text-red-300 hover:bg-red-500/15 flex items-center justify-center"
                    title="Hapus item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <input
                    className={`${inputClass} md:col-span-12 text-xs`}
                    value={item.desc}
                    onChange={(e) => {
                      const next = [...data.catalog]
                      next[index] = { ...item, desc: e.target.value }
                      setData({ ...data, catalog: next })
                    }}
                    placeholder="Deskripsi layanan"
                  />
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Tab 4: Security & Password */}
      {tab === "security" && (
        <div className="max-w-xl glass-card static-card rounded-2xl p-6 border border-white/10 flex flex-col gap-4">
          <h2 className="text-sm font-bold text-gold-300 uppercase tracking-wider">Ganti Password Admin</h2>
          <p className="text-xs text-chrome-300 leading-relaxed">
            Username aktif saat ini adalah <strong className="text-white">{adminUsername}</strong> (diambil dari Environment Variable{" "}
            <code className="text-gold-300">ADMIN_USERNAME</code>). Jika ingin mengganti password, buat hash baru di bawah lalu tempel hasilnya ke{" "}
            <code className="text-gold-300">ADMIN_PASSWORD_HASH</code> di Vercel / <code className="text-gold-300">.env.local</code>.
          </p>
          <form onSubmit={generateHash} className="flex flex-col gap-3">
            <input
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Password baru (minimal 8 karakter)"
              className={inputClass}
            />
            <button
              type="submit"
              disabled={generatingHash}
              className="px-4 py-2.5 rounded-xl bg-gold-500/20 border border-gold-400/50 text-gold-300 text-xs font-bold hover:bg-gold-500/30 w-fit"
            >
              {generatingHash ? "Membuat Hash..." : "Buat Hash Password Baru"}
            </button>
          </form>
          {generatedHash && (
            <div className="rounded-xl bg-navy-950/90 border border-emerald-400/30 p-3 flex flex-col gap-2">
              <div className="text-[11px] text-emerald-300 font-semibold">Salin ke ADMIN_PASSWORD_HASH:</div>
              <code className="text-xs text-chrome-200 break-all">{generatedHash}</code>
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard.writeText(generatedHash)
                  showNotice("ok", "Hash password berhasil disalin ke clipboard.")
                }}
                className="px-3 py-1.5 rounded-lg border border-white/15 text-xs text-chrome-200 hover:border-gold-400/50 w-fit inline-flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                Salin Hash
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
