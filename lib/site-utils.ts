import type { HomeConfig } from "./types"

export type PageKey = "home" | "about" | "demo" | "catalog" | "pricing" | "contact"

export const NAV_ITEMS: { key: PageKey; label: string }[] = [
  { key: "home", label: "Beranda" },
  { key: "about", label: "Profil & Keunggulan" },
  { key: "demo", label: "Demo Sub-Menu" },
  { key: "catalog", label: "Katalog 50+ Solusi" },
  { key: "pricing", label: "Harga & Alur Kerja" },
  { key: "contact", label: "Kontak" },
]

export const DEFAULT_WA_TEXT =
  "Halo V91 — VIRTU DIGITAL SOLUTION, saya ingin konsultasi gratis mengenai pembuatan sistem untuk bisnis kami."

export function buildWaUrl(phone: string, text?: string) {
  const digits = (phone || "6287788339910").replace(/[^0-9]/g, "")
  return `https://wa.me/${digits}?text=${encodeURIComponent(text || DEFAULT_WA_TEXT)}`
}

export function formatRupiah(num: number) {
  return "Rp " + Math.round(num).toLocaleString("id-ID")
}

export function getV91Estimate(hc: HomeConfig, users: number) {
  const t1 = Number(hc.roiV91Tier1) || 4500000
  const t2 = Number(hc.roiV91Tier2) || 8500000
  const t3 = Number(hc.roiV91Tier3) || 14000000
  return users <= 10 ? t1 : users <= 25 ? t2 : t3
}
