import { NextResponse } from "next/server"

function isAllowedBlobUrl(raw: string): URL | null {
  try {
    const parsed = new URL(raw)
    if (parsed.protocol !== "https:") return null
    if (!parsed.hostname.endsWith(".blob.vercel-storage.com")) return null
    return parsed
  } catch {
    return null
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const rawUrl = searchParams.get("url")
  if (!rawUrl) {
    return NextResponse.json({ error: "Parameter url wajib diisi." }, { status: 400 })
  }

  const target = isAllowedBlobUrl(rawUrl)
  if (!target) {
    return NextResponse.json({ error: "URL media tidak valid." }, { status: 400 })
  }

  const token = process.env.BLOB_READ_WRITE_TOKEN
  const headers: Record<string, string> = {}
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const upstream = await fetch(target.toString(), { headers, cache: "force-cache" })
  if (!upstream.ok || !upstream.body) {
    return NextResponse.json({ error: "Media tidak ditemukan." }, { status: upstream.status || 404 })
  }

  return new NextResponse(upstream.body, {
    status: 200,
    headers: {
      "Content-Type": upstream.headers.get("Content-Type") || "application/octet-stream",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  })
}
