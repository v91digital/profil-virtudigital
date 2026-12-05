"use client"

import { ArrowRight, Grid2x2, MessageCircle, MonitorPlay } from "lucide-react"
import type { SiteData } from "@/lib/types"
import { buildWaUrl, type PageKey } from "@/lib/site-utils"
import { DEFAULT_DATA } from "@/lib/defaults"
import { HeroParticles } from "../hero-particles"
import { PillarIcon } from "../pillar-icon"
import { RoiCalculator } from "../roi-calculator"

const KPI_TONES = ["text-gold-metallic", "text-silver-metallic", "text-gold-metallic", "text-emerald-400"]

export function HomePage({ data, onNavigate }: { data: SiteData; onNavigate: (p: PageKey) => void }) {
  const { brand: b, images: imgs, homeConfig: hc } = data
  const kpis = hc.kpis?.length ? hc.kpis : DEFAULT_DATA.homeConfig.kpis

  return (
    <div className="flex flex-col gap-12 page-enter">
      <section className="relative rounded-3xl overflow-hidden border border-gold-400/25 bg-navy-900 shadow-2xl">
        {hc.showParticles && <HeroParticles />}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-12">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="inline-flex self-start items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/15 border border-gold-400/35 text-[11px] font-bold tracking-widest uppercase text-gold-300">
              <span className="w-2 h-2 rounded-full bg-gold-400 animate-ping" aria-hidden="true" />
              <span>{b.badge}</span>
            </div>

            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgs.logo} alt={`Logo ${b.shortName}`} className="h-16 sm:h-20 w-auto object-contain animate-logo-glow" />
              <div className="h-12 w-px bg-gradient-to-b from-transparent via-gold-400/50 to-transparent" aria-hidden="true" />
              <div>
                <div className="text-xs font-bold tracking-[0.2em] text-gold-400 uppercase">{b.fullName}</div>
                <div className="text-xs text-chrome-400 mt-0.5">{b.entitySub}</div>
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.12] text-white text-balance">
              <span className="text-silver-metallic">{b.heroHeadline}</span>
              <br />
              <span className="text-gold-metallic">{b.heroSubHeadline}</span>
            </h1>

            <div className="rounded-2xl bg-navy-950/80 border-l-4 border-gold-400 p-4 sm:p-5 flex flex-col gap-1.5 shadow-inner">
              <div className="text-sm sm:text-base font-bold text-gold-300">{b.philosophyTitle}</div>
              <p className="text-xs sm:text-sm text-chrome-300 leading-relaxed">{b.philosophyBody}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={buildWaUrl(b.whatsappLink)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-6 py-3.5 rounded-xl text-sm inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{hc.ctaPrimaryText}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate("demo")}
                className="px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-gold-400/40 text-sm font-semibold text-white inline-flex items-center gap-2 transition-all"
              >
                <MonitorPlay className="w-4 h-4 text-gold-400" aria-hidden="true" />
                <span>{hc.ctaSecondaryText}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("catalog")}
                className="px-5 py-3.5 rounded-xl bg-transparent hover:bg-white/5 border border-gold-400/25 text-sm font-semibold text-gold-300 inline-flex items-center gap-2 transition-all"
              >
                <Grid2x2 className="w-4 h-4" aria-hidden="true" />
                <span>{hc.ctaTertiaryText}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-gold-400/30 shadow-2xl shadow-gold-500/10 animate-float">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgs.hero} alt={`${b.shortName} Digital Command Center`} className="w-full h-64 sm:h-80 object-cover" fetchPriority="high" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 glass-card static-card rounded-xl p-3.5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] text-gold-300 font-bold uppercase tracking-wider">{hc.heroCardTitle}</div>
                  <div className="text-xs text-chrome-200 mt-0.5">{hc.heroCardSub}</div>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-gold-500/20 border border-gold-400/40 text-gold-300 text-xs font-extrabold whitespace-nowrap">
                  {hc.heroCardPill}
                </div>
              </div>
            </div>
          </div>
        </div>

        {hc.showKpiStrip && (
          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 border-t border-white/10 bg-navy-950/75 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {kpis.map((k, idx) => (
              <div key={idx} className="p-4 sm:p-5 text-center">
                <div className={`text-2xl sm:text-3xl font-black ${KPI_TONES[idx % KPI_TONES.length]}`}>{k.value}</div>
                <div className="text-xs text-chrome-400 mt-1">{k.label}</div>
              </div>
            ))}
          </div>
        )}
      </section>

      {hc.showMarketingSection && (
        <section className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gold-400">{hc.marketingEyebrow}</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 text-balance">{hc.marketingTitle}</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("about")}
              className="self-start text-xs font-semibold text-gold-300 hover:text-gold-200 inline-flex items-center gap-1.5"
            >
              <span>Pelajari Profil Lengkap</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.marketingPillars.map((p) => (
              <div key={p.id} className="glass-card gold-top-accent rounded-2xl p-6 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  <div className="w-11 h-11 rounded-xl bg-gold-500/15 border border-gold-400/30 flex items-center justify-center text-gold-400">
                    <PillarIcon name={p.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">{p.title}</h3>
                  <p className="text-xs text-chrome-300 leading-relaxed">{p.short}</p>
                </div>
                <div className="pt-3 border-t border-white/10 text-[11px] text-gold-300/90 leading-relaxed">{p.benefit}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {hc.showRoiCalculator && <RoiCalculator data={data} />}

      {hc.showShowcaseCards && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ShowcaseCard
            image={imgs.dashboard}
            alt={`Executive Dashboard ${b.shortName}`}
            badge={hc.showcase1Badge}
            title={hc.showcase1Title}
            desc={hc.showcase1Desc}
            cta={hc.showcase1Cta}
            onClick={() => onNavigate("demo")}
          />
          <ShowcaseCard
            image={imgs.ecosystem}
            alt={`Ekosistem Modular ${b.shortName}`}
            badge={hc.showcase2Badge}
            title={hc.showcase2Title}
            desc={hc.showcase2Desc}
            cta={hc.showcase2Cta}
            onClick={() => onNavigate("pricing")}
          />
        </section>
      )}
    </div>
  )
}

function ShowcaseCard(props: { image: string; alt: string; badge: string; title: string; desc: string; cta: string; onClick: () => void }) {
  return (
    <div className="glass-card rounded-2xl overflow-hidden flex flex-col">
      <div className="relative h-56 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={props.image} alt={props.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent pointer-events-none" />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-navy-950/85 border border-gold-400/40 text-[11px] font-bold text-gold-300">
          {props.badge}
        </span>
      </div>
      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-white">{props.title}</h3>
          <p className="text-xs text-chrome-300 mt-1.5 leading-relaxed">{props.desc}</p>
        </div>
        <button type="button" onClick={props.onClick} className="self-start text-xs font-bold text-gold-300 hover:text-gold-200 inline-flex items-center gap-1.5">
          <span>{props.cta}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
