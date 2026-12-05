import { NextResponse } from "next/server"
import { isSameOrigin, requireAdmin } from "@/lib/admin-guard"
import { ALLOWED_TYPES, MAX_UPLOAD_BYTES, sniffImageType, storeImage } from "@/lib/media"

const ALLOWED_KEYS = new Set(["logo", "hero", "dashboard", "ecosystem"])

export async function POST(req: Request) {
  const session = await requireAdmin()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  if (!isSameOrigin(req)) {
    return NextResponse.json({ error: "Origin tidak diizinkan." }, { status: 403 })
  }

  let formData: FormData
  try {
    formData = await req.formData()
  } catch {
    return NextResponse.json({ error: "FormData tidak valid." }, { status: 400 })
  }

  const key = String(formData.get("key") || "")
  const file = formData.get("file")

  if (!ALLOWED_KEYS.has(key)) {
    return NextResponse.json({ error: "Kunci gambar tidak valid." }, { status: 400 })
  }
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "File gambar wajib diunggah." }, { status: 400 })
  }
  if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json({ error: "Ukuran file harus antara 1 byte hingga 4 MB." }, { status: 400 })
  }

  const buf = Buffer.from(await file.arrayBuffer())
  const detectedMime = sniffImageType(buf)
  if (!detectedMime || !ALLOWED_TYPES[detectedMime]) {
    return NextResponse.json({ error: "Format file harus PNG, JPG, atau WEBP yang valid." }, { status: 400 })
  }

  try {
    const url = await storeImage(key, buf, detectedMime)
    return NextResponse.json({ ok: true, url })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal mengunggah gambar." },
      { status: 500 },
    )
  }
}
