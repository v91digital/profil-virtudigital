import { Building2, Compass, MessageCircle, Target } from "lucide-react"
import type { SiteData } from "@/lib/types"
import { buildWaUrl } from "@/lib/site-utils"
import { PillarIcon } from "../pillar-icon"

export function AboutPage({ data }: { data: SiteData }) {
  const { brand: b, images: imgs } = data
  const rows: { label: string; value: string; tone?: string }[] = [
    { label: "Nama Brand & Entitas", value: `${b.fullName} (${b.entitySub})` },
    { label: "Pendiri & Tahun Berdiri", value: `${b.founder} • Berdiri Tahun ${b.foundedYear}`, tone: "text-gold-300" },
    { label: "Spesialisasi Utama", value: b.specialization },
    { label: "Alamat Kantor", value: b.address },
    { label: "Kontak Konsultasi", value: `WA: ${b.whatsappDisplay} • ${b.email}`, tone: "text-emerald-300" },
  ]

  return (
    <div className="flex flex-col gap-10 page-enter">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400">01 — 02 • Profil &amp; Filosofi Perusahaan</span>
          <h1 className="text-3xl sm:text-4xl font-black text-white mt-1 text-balance">
            Tentang <span className="text-gold-metallic">{b.fullName}</span>
          </h1>
        </div>
        <a
          href={buildWaUrl(b.whatsappLink, "Halo V91, saya ingin berdiskusi tentang profil dan kerja sama sistem untuk usaha kami.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold px-5 py-2.5 rounded-xl text-xs inline-flex items-center gap-2 self-start"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>Jadwalkan Diskusi Gratis</span>
        </a>
      </div>

      <section className="glass-card static-card gold-top-accent rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <p className="text-sm text-chrome-200 leading-relaxed">
            <strong className="text-gold-300">{b.fullName}</strong> adalah mitra pengembangan teknologi informasi yang berfokus pada pembuatan
            aplikasi berbasis web, sistem manajemen operasional, serta digitalisasi administrasi bisnis dan instansi. Kami hadir membantu UMKM,
            perusahaan berkembang, korporasi, hingga lembaga publik mengubah pekerjaan manual yang rumit menjadi sistem otomatis yang rapi,
            cepat, dan akurat.
          </p>
          <div className="rounded-2xl bg-navy-950/90 border border-gold-400/30 p-5 flex flex-col gap-2">
            <h2 className="text-sm sm:text-base font-bold text-gold-300">{b.commitmentTitle}</h2>
            <p className="text-xs sm:text-sm text-chrome-300 leading-relaxed">{b.commitmentBody}</p>
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden border border-gold-400/25 bg-navy-950">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgs.dashboard} alt={`${b.shortName} Workspace`} className="w-full h-52 object-cover" />
            <div className="p-4 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgs.logo} alt="" className="h-10 w-auto object-contain" />
              <div className="text-xs">
                <div className="font-bold text-white">{b.fullName}</div>
                <div className="text-chrome-400">{b.tagline}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 glass-card static-card rounded-2xl p-6 flex flex-col gap-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Building2 className="w-5 h-5 text-gold-400" aria-hidden="true" />
            <span>Identitas Resmi Perusahaan</span>
          </h2>
          <dl className="divide-y divide-white/10 text-xs sm:text-sm">
            {rows.map((r) => (
              <div key={r.label} className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-chrome-400">{r.label}</dt>
                <dd className={`font-semibold sm:text-right max-w-xs ${r.tone ?? "text-white"}`}>{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6 glass-card static-card rounded-2xl p-6 flex flex-col gap-5">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-2">
              <Compass className="w-5 h-5 text-gold-400" aria-hidden="true" />
              <span>Visi V91</span>
            </h2>
            <p className="text-xs sm:text-sm text-chrome-200 leading-relaxed bg-navy-950/70 rounded-xl p-4 border border-white/10">{b.vision}</p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-3">
              <Target className="w-5 h-5 text-gold-400" aria-hidden="true" />
              <span>Misi Utama</span>
            </h2>
            <ol className="flex flex-col gap-2.5">
              {b.missions.map((m, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-chrome-200">
                  <span className="w-6 h-6 rounded-lg bg-gold-500/20 border border-gold-400/40 text-gold-300 font-bold text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{m}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold text-white">Pilar Keunggulan &amp; Manfaat Langsung Bagi Klien</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.marketingPillars.map((p) => (
            <div key={p.id} className="glass-card rounded-2xl p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-400/35 flex items-center justify-center text-gold-400 shrink-0">
                <PillarIcon name={p.icon} fallback="check" className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gold-300">{p.title}</h3>
                <p className="text-xs text-chrome-300 mt-1 leading-relaxed">{p.benefit}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
