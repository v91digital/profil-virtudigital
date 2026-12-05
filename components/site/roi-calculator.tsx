"use client"

import { useState } from "react"
import { Calculator } from "lucide-react"
import type { SiteData } from "@/lib/types"
import { buildWaUrl, formatRupiah, getV91Estimate } from "@/lib/site-utils"

export function RoiCalculator({ data }: { data: SiteData }) {
  const hc = data.homeConfig
  const [users, setUsers] = useState(Number(hc.roiDefaultUsers) || 12)
  const [months, setMonths] = useState(Number(hc.roiDefaultMonths) || 24)
  const [fee, setFee] = useState(Number(hc.roiDefaultSaasFee) || 250000)

  const saasTotal = users * fee * months
  const v91 = getV91Estimate(hc, users)
  const savings = Math.max(0, saasTotal - v91)

  const consultText = `Halo V91, saya ingin mendiskusikan anggaran sistem untuk ${users} pengguna. Estimasi sewa SaaS ${months} bulan: ${formatRupiah(saasTotal)}, estimasi V91: ${formatRupiah(v91)}.`

  return (
    <section className="glass-card static-card rounded-3xl p-6 sm:p-8 border border-gold-400/25">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-bold text-emerald-300">
            <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{hc.roiBadge}</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white text-balance">{hc.roiTitle}</h2>
          <p className="text-xs sm:text-sm text-chrome-300 leading-relaxed">{hc.roiDesc}</p>

          <div className="flex flex-col gap-4 pt-2">
            <Slider id="calcUsers" label="Jumlah Pengguna / Staf" display={`${users} User`} min={3} max={50} step={1} value={users} onChange={setUsers} />
            <Slider id="calcMonths" label="Durasi Pemakaian Sistem" display={`${months} Bulan`} min={6} max={48} step={6} value={months} onChange={setMonths} />
            <Slider
              id="calcFee"
              label="Asumsi Langganan SaaS / User / Bulan"
              display={formatRupiah(fee)}
              min={100000}
              max={500000}
              step={50000}
              value={fee}
              onChange={setFee}
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-navy-950/90 border border-red-500/30 p-5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-red-300">Total Sewa SaaS Bulanan</div>
              <div className="text-2xl font-black text-white mt-2">{formatRupiah(saasTotal)}</div>
              <div className="text-[11px] text-chrome-400 mt-1">Terus keluar setiap bulan &amp; tidak jadi aset</div>
            </div>
            <div className="rounded-2xl bg-navy-950/90 border border-gold-400/50 p-5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-gold-300">{hc.roiV91CardLabel || "Estimasi V91 Sekali Bayar"}</div>
              <div className="text-2xl font-black text-gold-metallic mt-2">{formatRupiah(v91)}</div>
              <div className="text-[11px] text-chrome-400 mt-1">{hc.roiV91CardNote || "100% Custom SOP • Jadi aset milik Anda"}</div>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-emerald-950/80 to-navy-950 border border-emerald-400/40 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-emerald-300 uppercase tracking-wider">Potensi Penghematan Bisnis Anda</div>
              <div className="text-2xl sm:text-3xl font-black text-emerald-400 mt-1" aria-live="polite">
                {formatRupiah(savings)}
              </div>
            </div>
            {/* text-navy-950 keeps the label dark and high-contrast, matching the header "Konsultasi Gratis" button */}
            <a
              href={buildWaUrl(data.brand.whatsappLink, consultText)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-navy-950 px-4 py-2.5 rounded-xl text-xs whitespace-nowrap"
            >
              Diskusikan Anggaran
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Slider(props: {
  id: string
  label: string
  display: string
  min: number
  max: number
  step: number
  value: number
  onChange: (v: number) => void
}) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5">
        <label htmlFor={props.id} className="text-chrome-300 font-medium">
          {props.label}
        </label>
        <span className="font-bold text-gold-300">{props.display}</span>
      </div>
      <input
        id={props.id}
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        onChange={(e) => props.onChange(Number(e.target.value))}
        className="gold-slider w-full"
      />
    </div>
  )
}
