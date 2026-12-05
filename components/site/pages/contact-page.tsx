"use client"

import { useRef } from "react"
import { Copy, Mail, MapPin, MessageCircle, Send } from "lucide-react"
import type { SiteData } from "@/lib/types"
import { buildWaUrl } from "@/lib/site-utils"
import { useToast } from "../toast"

// Short, single-line labels so this select stays aligned with "Kategori Solusi".
const SCALE_OPTIONS = [
  { value: "Level 1: Starter (Rp 750rb - 2,5 Jt)", label: "Level 1 — Starter" },
  { value: "Level 2: UMKM / Ready (Rp 2,5 Jt - 6 Jt)", label: "Level 2 — UMKM / Ready" },
  { value: "Level 3: Business Custom (Rp 6 Jt - 15 Jt)", label: "Level 3 — Business Custom" },
  { value: "Level 4: Enterprise (Rp 15 Jt+)", label: "Level 4 — Enterprise" },
  { value: "Belum Yakin - Minta Rekomendasi", label: "Belum Yakin — Rekomendasi" },
]

const CATEGORY_OPTIONS = [
  "Kasir POS, Stok & Keuangan",
  "HRIS, Absensi GPS & Payroll",
  "Pelayanan Publik & Administrasi",
  "CRM, Booking & Loyalitas",
  "Pendidikan, PPDB & LMS",
  "Website Profil / Custom Web App",
]

const fieldClass =
  "w-full px-4 py-2.5 rounded-xl bg-navy-950/90 border border-white/15 text-sm text-white placeholder-chrome-400/60 focus:outline-none focus:border-gold-400"
const selectClass = `${fieldClass} truncate pr-8`

export function ContactPage({ data }: { data: SiteData }) {
  const b = data.brand
  const toast = useToast()
  const formRef = useRef<HTMLFormElement>(null)

  const buildMessage = () => {
    const form = formRef.current
    if (!form) return null
    if (!form.reportValidity()) return null
    const fd = new FormData(form)
    return [
      `Halo ${b.fullName}, saya ingin konsultasi gratis.`,
      "",
      `Nama: ${fd.get("name")}`,
      `Usaha / Instansi: ${fd.get("business")}`,
      `Skala Kebutuhan: ${fd.get("scale")}`,
      `Kategori Solusi: ${fd.get("category")}`,
      "",
      `Kendala Operasional:`,
      `${fd.get("problem")}`,
    ].join("\n")
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = buildMessage()
    if (!msg) return
    window.open(buildWaUrl(b.whatsappLink, msg), "_blank", "noopener,noreferrer")
    toast("Membuka WhatsApp dengan pesan konsultasi Anda...", "success")
  }

  const onCopy = async () => {
    const msg = buildMessage()
    if (!msg) return
    try {
      await navigator.clipboard.writeText(msg)
      toast("Pesan konsultasi berhasil disalin.", "success")
    } catch {
      toast("Gagal menyalin otomatis. Silakan salin secara manual.", "warning")
    }
  }

  return (
    <div className="flex flex-col gap-8 page-enter">
      <div className="border-b border-white/10 pb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-400">Konsultasi &amp; Bedah Masalah Gratis</span>
        <h1 className="text-3xl sm:text-4xl font-black text-white mt-1 text-balance">
          Punya Masalah Operasional? <span className="text-gold-metallic">Ceritakan Saja Dulu!</span>
        </h1>
        <p className="text-xs sm:text-sm text-chrome-300 mt-2 max-w-2xl leading-relaxed">
          Jangan biarkan keraguan soal biaya menunda kemajuan bisnis Anda. Kami berikan konsep solusi terbaik terlebih dahulu, harga mengikuti
          kebutuhan dan kemampuan Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 glass-card static-card gold-top-accent rounded-3xl p-6 sm:p-8">
          <h2 className="text-lg font-bold text-white mb-5">Formulir Konsultasi Cepat</h2>
          <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field id="cName" label="Nama Lengkap">
                <input id="cName" name="name" type="text" required maxLength={100} placeholder="Contoh: Budi Santoso" className={fieldClass} />
              </Field>
              <Field id="cBusiness" label="Nama Usaha / Instansi">
                <input id="cBusiness" name="business" type="text" required maxLength={120} placeholder="Contoh: Toko Maju Jaya" className={fieldClass} />
              </Field>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
              <Field id="cScale" label="Skala Kebutuhan">
                <select id="cScale" name="scale" className={selectClass}>
                  {SCALE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="cCategory" label="Kategori Solusi">
                <select id="cCategory" name="category" className={selectClass}>
                  {CATEGORY_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field id="cProblem" label="Ceritakan Kendala Operasional Anda">
              <textarea
                id="cProblem"
                name="problem"
                rows={4}
                required
                maxLength={1500}
                placeholder="Contoh: Pencatatan stok gudang dan kasir masih manual pakai buku, sering selisih saat tutup toko..."
                className={fieldClass}
              />
            </Field>
            <div className="flex flex-wrap gap-3 pt-1">
              <button type="submit" className="btn-gold px-6 py-3 rounded-xl text-sm inline-flex items-center gap-2">
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Kirim Konsultasi via WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={onCopy}
                className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-chrome-200 inline-flex items-center gap-2"
              >
                <Copy className="w-4 h-4 text-gold-400" aria-hidden="true" />
                <span>Salin Pesan</span>
              </button>
            </div>
          </form>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="glass-card static-card rounded-3xl p-6 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.images.logo} alt={`Logo ${b.shortName}`} className="h-12 w-auto object-contain" />
              <div>
                <div className="font-extrabold text-gold-metallic">{b.fullName}</div>
                <div className="text-xs text-chrome-400">Pendiri: {b.founder}</div>
              </div>
            </div>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={buildWaUrl(b.whatsappLink)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                <div>
                  <div className="text-[11px] text-emerald-300 font-bold uppercase">WhatsApp Konsultasi</div>
                  <div className="font-bold text-white">{b.whatsappDisplay}</div>
                </div>
              </a>
              <a
                href={`mailto:${b.email}`}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-gold-400/40 transition-colors"
              >
                <Mail className="w-5 h-5 text-gold-400" aria-hidden="true" />
                <div>
                  <div className="text-[11px] text-chrome-400 font-bold uppercase">Email Resmi</div>
                  <div className="font-bold text-white">{b.email}</div>
                </div>
              </a>
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
                <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-[11px] text-chrome-400 font-bold uppercase">Alamat Kantor</div>
                  <div className="text-xs text-chrome-200 mt-0.5">{b.address}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-gold-400/25">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={data.images.ecosystem} alt={`Ekosistem ${b.shortName}`} loading="lazy" className="w-full h-44 object-cover" />
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-xs font-semibold text-chrome-300 mb-1.5 whitespace-nowrap">
        {label}
      </label>
      {children}
    </div>
  )
}
