import "server-only"
import { promises as fs } from "node:fs"
import path from "node:path"
import { randomUUID } from "node:crypto"
import { put } from "@vercel/blob"
import { getStorageMode } from "./content"

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024
export const ALLOWED_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
}

// Validate actual file bytes, not just the client-declared MIME type.
export function sniffImageType(buf: Buffer): string | null {
  if (buf.length >= 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])))
    return "image/png"
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg"
  if (buf.length >= 12 && buf.subarray(0, 4).toString() === "RIFF" && buf.subarray(8, 12).toString() === "WEBP")
    return "image/webp"
  return null
}

export function isBlobConfigured() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN)
}

export async function storeImage(key: string, buf: Buffer, mime: string) {
  const ext = ALLOWED_TYPES[mime]
  const fileName = `${key}-${Date.now()}-${randomUUID().slice(0, 8)}.${ext}`

  if (isBlobConfigured()) {
    const blob = await put(`images/${fileName}`, buf, {
      access: "private",
      contentType: mime,
      addRandomSuffix: false,
    })
    return `/api/media?url=${encodeURIComponent(blob.url)}`
  }

  if (getStorageMode() === "readonly" || process.env.NODE_ENV === "production") {
    throw new Error("Vercel Blob belum dikonfigurasi (BLOB_READ_WRITE_TOKEN kosong).")
  }
  const dir = path.join(process.cwd(), "public", "uploads")
  await fs.mkdir(dir, { recursive: true })
  await fs.writeFile(path.join(dir, fileName), buf)
  return `/uploads/${fileName}`
}
