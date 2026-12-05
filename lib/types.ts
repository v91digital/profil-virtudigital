export type Brand = {
  shortName: string
  fullName: string
  entitySub: string
  badge: string
  heroHeadline: string
  heroSubHeadline: string
  philosophyTitle: string
  philosophyBody: string
  commitmentTitle: string
  commitmentBody: string
  tagline: string
  founder: string
  foundedYear: string
  specialization: string
  address: string
  whatsappDisplay: string
  whatsappLink: string
  email: string
  vision: string
  missions: string[]
}

export type ImageKey = "logo" | "hero" | "dashboard" | "ecosystem"
export type SiteImages = Record<ImageKey, string>

export type HomeConfig = {
  showParticles: boolean
  showKpiStrip: boolean
  showMarketingSection: boolean
  showRoiCalculator: boolean
  showShowcaseCards: boolean
  ctaPrimaryText: string
  ctaSecondaryText: string
  ctaTertiaryText: string
  heroCardTitle: string
  heroCardSub: string
  heroCardPill: string
  kpis: { value: string; label: string }[]
  marketingEyebrow: string
  marketingTitle: string
  roiBadge: string
  roiTitle: string
  roiDesc: string
  roiDefaultUsers: number
  roiDefaultMonths: number
  roiDefaultSaasFee: number
  roiV91Tier1: number
  roiV91Tier2: number
  roiV91Tier3: number
  roiV91CardLabel: string
  roiV91CardNote: string
  showcase1Badge: string
  showcase1Title: string
  showcase1Desc: string
  showcase1Cta: string
  showcase2Badge: string
  showcase2Title: string
  showcase2Desc: string
  showcase2Cta: string
}

export type MarketingPillar = { id: string; icon: string; title: string; short: string; benefit: string }
export type PricingLevel = {
  id: string
  badge: string
  price: string
  subtitle: string
  highlight: boolean
  features: string[]
}
export type CatalogItem = { code: string; cat: string; name: string; desc: string; price: string }
export type WorkflowStep = { num: string; title: string; desc: string }
export type TechStack = { name: string; tier: string; desc: string }

export type SiteData = {
  brand: Brand
  images: SiteImages
  homeConfig: HomeConfig
  marketingPillars: MarketingPillar[]
  pricingLevels: PricingLevel[]
  catalog: CatalogItem[]
  workflowSteps: WorkflowStep[]
  techStacks: TechStack[]
}

export type DemoModule = {
  code: string
  header: string
  badge: string
  menus: string[]
  kpis: { label: string; val: string; tone: string }[]
  columns: string[]
  rows: string[][]
  note: string
}
