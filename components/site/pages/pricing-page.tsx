import { CheckCircle2 } from "lucide-react"
import type { SiteData } from "@/lib/types"
import { buildWaUrl, type PageKey } from "@/lib/site-utils"

export function PricingPage({ data, onNavigate }: { data: SiteData; onNavigate: (p: PageKey) => void }) {
  return (
    <div className="flex flex-col gap-12 page-enter">
      <div className="border-b border-white/10 pb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-gold-400">04 &amp; 06 • Panduan Rate Harga, Alur Kerja &amp; Teknologi</span>
        <h1 className="text-3xl sm:text-4xl font-black text-white mt-1 text-balance">
          Skema Investasi <span className="text-gold-metallic">Fleksibel &amp; Transparan</span>
        </h1>
        <p className="text-xs sm:text-sm text-chrome-300 mt-2 max-w-3xl leading-relaxed">
          Angka di bawah adalah estimasi acuan (starting rate)—seluruh harga bersifat terbuka untuk negosiasi dan dapat disesuaikan dengan skala
          usaha maupun prioritas anggaran Anda.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {data.pricingLevels.map((lv) => (
          <div
            key={lv.id}
            className={`glass-card rounded-2xl p-6 flex flex-col justify-between gap-5 relative ${
              lv.highlight ? "border-gold-400 ring-1 ring-gold-400/40 bg-gradient-to-b from-gold-500/10 to-navy-900/90" : ""
            }`}
          >
            {lv.highlight && (
              <span className="absolute -top-3 right-4 px-3 py-0.5 rounded-full bg-gold-500 text-navy-950 text-[10px] font-black uppercase tracking-wider">
                Paling Populer
              </span>
            )}
            <div className="flex flex-col gap-3">
              <div className="self-start px-2.5 py-1 rounded-lg bg-white/5 border border-white/15 text-[10px] font-extrabold tracking-wider text-gold-300">
                {lv.badge}
              </div>
              <div className="text-xl font-black text-white">{lv.price}</div>
              <div className="text-xs font-semibold text-chrome-300">{lv.subtitle}</div>
              <ul className="flex flex-col gap-2 pt-2 border-t border-white/10">
                {lv.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-chrome-200">
                    <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={buildWaUrl(data.brand.whatsappLink, `Halo V91, saya ingin konsultasi paket ${lv.badge} (${lv.price}).`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${
                lv.highlight ? "btn-gold" : "bg-white/5 hover:bg-gold-500/20 border border-gold-400/30 text-gold-300 font-bold"
              } w-full py-2.5 rounded-xl text-xs text-center transition-all`}
            >
              Konsultasi Paket Ini
            </a>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-gradient-to-r from-amber-950/60 via-navy-900 to-navy-950 border border-gold-400/40 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-base font-extrabold text-gold-300">Prinsip Negosiasi V91 — Solusi Sesuai Kemampuan Anda</h2>
          <p className="text-xs sm:text-sm text-chrome-200 leading-relaxed max-w-3xl">
            Anggaran terbatas bukan penghalang untuk memiliki sistem profesional. Jika dana Anda saat ini baru mencukupi untuk Level Starter atau
            UMKM, kami akan membantu menyederhanakan fitur agar tetap berjalan optimal dengan biaya paling hemat, dan dapat di-upgrade kapan saja
            di masa depan. Diskusikan kebutuhan Anda terlebih dahulu, kami buatkan rancangan terbaiknya tanpa komitmen biaya di awal.
          </p>
        </div>
        <button type="button" onClick={() => onNavigate("contact")} className="btn-gold px-5 py-3 rounded-xl text-xs whitespace-nowrap">
          Ceritakan Kebutuhan Anda
        </button>
      </div>

      <section className="flex flex-col gap-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">Layanan Pendukung (SV-01 s/d SV-10)</span>
          <h2 className="text-2xl font-extrabold text-white mt-1">7 Tahap Pengerjaan Terukur</h2>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.workflowSteps.map((s) => (
            <li key={s.num} className="glass-card rounded-2xl p-5 flex flex-col gap-2.5">
              <div className="text-2xl font-black text-gold-metallic">{s.num}</div>
              <h3 className="text-sm font-bold text-white">{s.title}</h3>
              <p className="text-xs text-chrome-300 leading-relaxed">{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="glass-card static-card rounded-3xl p-6 sm:p-8 flex flex-col gap-5">
        <div>
          <h2 className="text-xl font-extrabold text-white">Pilihan Teknologi Modern &amp; Efisien</h2>
          <p className="text-xs text-chrome-300 mt-1">
            Kami memilihkan arsitektur teknologi terbaik yang paling hemat biaya operasional namun tetap cepat dan aman.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {data.techStacks.map((t) => (
            <div key={t.name} className="rounded-2xl bg-navy-950/80 border border-white/10 p-4 flex flex-col items-start gap-2">
              <span className="px-2 py-0.5 rounded bg-gold-500/15 text-[10px] font-bold text-gold-300">{t.tier}</span>
              <div className="text-sm font-bold text-white">{t.name}</div>
              <p className="text-[11px] text-chrome-400 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
