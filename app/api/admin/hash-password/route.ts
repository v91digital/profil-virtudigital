import { randomBytes, scryptSync } from "node:crypto"
import { NextResponse } from "next/server"
import { z } from "zod"
import { isSameOrigin, requireAdmin } from "@/lib/admin-guard"

const bodySchema = z.object({
  newPassword: z.string().min(8, "Password baru minimal 8 karakter.").max(200),
})

export async function POST(req: Request) {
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

  const parsed = bodySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Input tidak valid." }, { status: 400 })
  }

  const salt = randomBytes(16).toString("hex")
  const derived = scryptSync(parsed.data.newPassword, Buffer.from(salt, "hex"), 64, { N: 16384, r: 8, p: 1 }).toString("hex")
  return NextResponse.json({ ok: true, hash: `scrypt$${salt}$${derived}` })
}
