import { NextResponse } from "next/server"
import { z } from "zod"
import { adminConfigReady, isSameOrigin } from "@/lib/admin-guard"
import { safeEqualString, verifyPassword } from "@/lib/password"
import { clearFailures, getLockout, registerFailure } from "@/lib/rate-limit"
import { SESSION_COOKIE, getSessionSecret, sessionCookieOptions, signSession } from "@/lib/session"

const loginSchema = z.object({
  username: z.string().trim().min(1).max(100),
  password: z.string().min(1).max(200),
})

function clientKey(req: Request) {
  const fwd = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  return fwd || req.headers.get("x-real-ip") || "unknown"
}

export async function POST(req: Request) {
  if (!isSameOrigin(req)) {
    return NextResponse.json({ error: "Origin tidak diizinkan." }, { status: 403 })
  }
  if (!adminConfigReady()) {
    return NextResponse.json(
      { error: "Konfigurasi admin belum lengkap (ADMIN_USERNAME, ADMIN_PASSWORD_HASH, SESSION_SECRET)." },
      { status: 503 },
    )
  }

  const ip = clientKey(req)
  const lockedMs = getLockout(ip)
  if (lockedMs > 0) {
    const mins = Math.ceil(lockedMs / 60000)
    return NextResponse.json({ error: `Terlalu banyak percobaan gagal. Coba lagi dalam ${mins} menit.` }, { status: 429 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 })
  }

  const parsed = loginSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Username dan password wajib diisi." }, { status: 400 })
  }

  const expectedUser = process.env.ADMIN_USERNAME ?? ""
  const expectedHash = process.env.ADMIN_PASSWORD_HASH ?? ""
  const secret = getSessionSecret()
  if (!secret) {
    return NextResponse.json({ error: "SESSION_SECRET minimal 32 karakter." }, { status: 503 })
  }

  const userOk = safeEqualString(parsed.data.username, expectedUser)
  const passOk = verifyPassword(parsed.data.password, expectedHash)

  if (!userOk || !passOk) {
    const status = registerFailure(ip)
    if (status.lockedMs > 0) {
      return NextResponse.json(
        { error: "Terlalu banyak percobaan gagal. Akun dikunci sementara 5 menit." },
        { status: 429 },
      )
    }
    return NextResponse.json(
      { error: `Username atau password salah. Sisa percobaan: ${status.remainingAttempts}x.` },
      { status: 401 },
    )
  }

  clearFailures(ip)
  const now = Date.now()
  const token = await signSession({ u: expectedUser, iat: now, ls: now }, secret)
  const res = NextResponse.json({ ok: true })
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions())
  return res
}
