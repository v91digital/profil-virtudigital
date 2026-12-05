import "server-only"
import { promises as fs } from "node:fs"
import path from "node:path"
import { DEFAULT_DATA } from "./defaults"
import type { SiteData } from "./types"
import { CONTENT_ROW_ID, ensureContentTable, getNeonSql } from "./neon"

const LOCAL_FILE = path.join(process.cwd(), ".data", "site-content.json")

export type StorageMode = "neon" | "local" | "readonly"

export function getStorageMode(): StorageMode {
  if (getNeonSql()) return "neon"
  return process.env.NODE_ENV === "production" ? "readonly" : "local"
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v)
}

// Merge stored overrides on top of defaults so newly added default fields always exist.
export function mergeSiteData(override: unknown): SiteData {
  const base = structuredClone(DEFAULT_DATA)
  if (!isPlainObject(override)) return base
  const o = override as Partial<SiteData>
  return {
    brand: { ...base.brand, ...(isPlainObject(o.brand) ? o.brand : {}) },
    images: { ...base.images, ...(isPlainObject(o.images) ? o.images : {}) },
    homeConfig: { ...base.homeConfig, ...(isPlainObject(o.homeConfig) ? o.homeConfig : {}) },
    marketingPillars: Array.isArray(o.marketingPillars) && o.marketingPillars.length ? o.marketingPillars : base.marketingPillars,
    pricingLevels: Array.isArray(o.pricingLevels) && o.pricingLevels.length ? o.pricingLevels : base.pricingLevels,
    catalog: Array.isArray(o.catalog) ? o.catalog : base.catalog,
    workflowSteps: Array.isArray(o.workflowSteps) && o.workflowSteps.length ? o.workflowSteps : base.workflowSteps,
    techStacks: Array.isArray(o.techStacks) && o.techStacks.length ? o.techStacks : base.techStacks,
  }
}

export async function getSiteData(): Promise<SiteData> {
  const sql = getNeonSql()
  try {
    if (sql) {
      await ensureContentTable(sql)
      const rows = (await sql`SELECT data FROM site_content WHERE id = ${CONTENT_ROW_ID} LIMIT 1`) as { data: unknown }[]
      return mergeSiteData(rows[0]?.data)
    }
    const raw = await fs.readFile(LOCAL_FILE, "utf8")
    return mergeSiteData(JSON.parse(raw))
  } catch {
    return structuredClone(DEFAULT_DATA)
  }
}

export async function saveSiteData(data: SiteData) {
  const sql = getNeonSql()
  if (sql) {
    await ensureContentTable(sql)
    await sql`
      INSERT INTO site_content (id, data, updated_at)
      VALUES (${CONTENT_ROW_ID}, ${JSON.stringify(data)}::jsonb, NOW())
      ON CONFLICT (id) DO UPDATE
      SET data = EXCLUDED.data, updated_at = NOW()
    `
    return
  }
  if (getStorageMode() === "readonly") {
    throw new Error("Database Neon belum dikonfigurasi (DATABASE_URL kosong). Hubungkan Neon agar perubahan dapat disimpan di production.")
  }
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true })
  await fs.writeFile(LOCAL_FILE, JSON.stringify(data, null, 2), "utf8")
}
