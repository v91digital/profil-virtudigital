import { z } from "zod"

const str = (max = 600) => z.string().trim().max(max)
const imageUrl = z
  .string()
  .max(1000)
  .refine((v) => v.startsWith("/") || /^https:\/\//.test(v), "URL gambar tidak valid")

export const brandSchema = z.object({
  shortName: str(80).min(1),
  fullName: str(120).min(1),
  entitySub: str(160),
  badge: str(120),
  heroHeadline: str(160).min(1),
  heroSubHeadline: str(160),
  philosophyTitle: str(200),
  philosophyBody: str(1200),
  commitmentTitle: str(300),
  commitmentBody: str(2000),
  tagline: str(240),
  founder: str(120),
  foundedYear: str(10),
  specialization: str(400),
  address: str(300),
  whatsappDisplay: str(40),
  whatsappLink: z.string().trim().regex(/^[0-9]{8,16}$/, "Nomor WhatsApp harus 8-16 digit angka, contoh 6287788339910"),
  email: z.string().trim().email("Email tidak valid").max(160),
  vision: str(1200),
  missions: z.array(str(400)).max(12),
})

export const catalogItemSchema = z.object({
  code: z.string().trim().regex(/^(ST|DY)-[0-9A-Za-z/]{1,10}$/, "Kode harus diawali ST- atau DY-"),
  cat: z.enum(["statis", "bisnis", "sdm", "publik", "penjualan", "pendidikan"]),
  name: str(120).min(1),
  desc: str(500),
  price: str(80).min(1),
})

export const pricingLevelSchema = z.object({
  id: str(20),
  badge: str(80).min(1),
  price: str(80).min(1),
  subtitle: str(160),
  highlight: z.boolean(),
  features: z.array(str(200)).max(12),
})

export const siteUpdateSchema = z.object({
  brand: brandSchema,
  images: z.object({ logo: imageUrl, hero: imageUrl, dashboard: imageUrl, ecosystem: imageUrl }),
  catalog: z.array(catalogItemSchema).max(200),
  pricingLevels: z.array(pricingLevelSchema).length(4),
})

export type SiteUpdate = z.infer<typeof siteUpdateSchema>
