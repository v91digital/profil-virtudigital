import { revalidatePath } from "next/cache"
import { NextResponse } from "next/server"
import { isSameOrigin, requireAdmin } from "@/lib/admin-guard"
import { getSiteData, getStorageMode, saveSiteData } from "@/lib/content"
import { isBlobConfigured } from "@/lib/media"
import { siteUpdateSchema } from "@/lib/schema"

export async function GET() {
  const session = await requireAdmin()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  const data = await getSiteData()
  return NextResponse.json({
    data,
    storageMode: getStorageMode(),
    blobConfigured: isBlobConfigured(),
  })
}

export async function PUT(req: Request) {
  const session = await requireAdmin()
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  if (!isSameOrigin(req)) {
    return NextResponse.json({ error: "Origin tidak diizinkan." }, { status: 403 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "JSON tidak valid." }, { status: 400 })
  }

  const parsed = siteUpdateSchema.safeParse(body)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]
    return NextResponse.json(
      { error: firstIssue ? `${firstIssue.path.join(".")}: ${firstIssue.message}` : "Validasi data gagal." },
      { status: 400 },
    )
  }

  const current = await getSiteData()
  const nextData = {
    ...current,
    brand: parsed.data.brand,
    images: parsed.data.images,
    catalog: parsed.data.catalog,
    pricingLevels: parsed.data.pricingLevels,
  }

  try {
    await saveSiteData(nextData)
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal menyimpan ke database." },
      { status: 500 },
    )
  }

  revalidatePath("/")
  revalidatePath("/admin")
  return NextResponse.json({ ok: true, data: nextData })
}
