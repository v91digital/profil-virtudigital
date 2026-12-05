import "server-only"
import { neon, type NeonQueryFunction } from "@neondatabase/serverless"

export const CONTENT_ROW_ID = "main"

let sqlClient: NeonQueryFunction<false, false> | null | undefined
let schemaReadyPromise: Promise<void> | null = null

export function getNeonSql() {
  if (sqlClient !== undefined) return sqlClient
  const url = process.env.DATABASE_URL
  sqlClient = url ? neon(url) : null
  return sqlClient
}

export async function ensureContentTable(sql: NeonQueryFunction<false, false>) {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS site_content (
          id TEXT PRIMARY KEY,
          data JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `
    })().catch((err) => {
      schemaReadyPromise = null
      throw err
    })
  }
  await schemaReadyPromise
}
