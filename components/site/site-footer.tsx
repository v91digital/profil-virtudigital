import { Mail, MapPin, Phone } from "lucide-react"
import type { SiteData } from "@/lib/types"
import type { PageKey } from "@/lib/site-utils"

const FOOTER_LINKS: { key: PageKey; label: string }[] = [
  { key: "home", label: "Beranda" },
  { key: "about", label: "Profil & Keunggulan" },
  { key: "demo", label: "Demo Sub-Menu" },
  { key: "catalog", label: "Katalog Layanan" },
  { key: "pricing", label: "Harga & Alur Kerja" },
  { key: "contact", label: "Konsultasi Gratis" },
]

export function SiteFooter({ data, onNavigate }: { data: SiteData; onNavigate: (p: PageKey) => void }) {
  const b = data.brand
  return (
    <footer className="relative z-10 border-t border-white/10 bg-navy-950/90 backdrop-blur-md mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div>
            <div className="flex items-center gap-3 mb-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.images.logo} alt={`Logo ${b.shortName}`} className="h-11 w-auto object-contain select-none" />
              <div>
                <div className="font-extrabold text-gold-metallic tracking-wide text-sm">{b.fullName}</div>
                <div className="text-xs text-chrome-400">Official Company Profile • {b.foundedYear}</div>
              </div>
            </div>
            <p className="text-xs text-chrome-400 leading-relaxed max-w-sm">{b.tagline}</p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gold-400 mb-3">Navigasi Menu</h2>
            <div className="grid grid-cols-2 gap-2 text-sm text-chrome-300">
              {FOOTER_LINKS.map((l) => (
                <button key={l.key} type="button" onClick={() => onNavigate(l.key)} className="text-left hover:text-gold-300 transition-colors">
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gold-400 mb-3">Kontak Resmi</h2>
            <div className="flex flex-col gap-2 text-xs text-chrome-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{b.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" aria-hidden="true" />
                <span>WhatsApp: {b.whatsappDisplay}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" aria-hidden="true" />
                <a href={`mailto:${b.email}`} className="hover:text-gold-300">
                  Email: {b.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-chrome-400">
          <div>
            &copy; {b.foundedYear} {b.fullName}. Seluruh hak cipta dilindungi.
          </div>
          <span>Berdiri {b.foundedYear} • Jakarta Timur</span>
        </div>
      </div>
    </footer>
  )
}
