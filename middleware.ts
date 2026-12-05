import { NextResponse, type NextRequest } from "next/server"
import { SESSION_COOKIE, getSessionSecret, sessionCookieOptions, signSession, verifySession } from "@/lib/session"

const PUBLIC_ADMIN_PATHS = new Set(["/admin/login", "/api/admin/login", "/api/admin/logout"])

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  if (PUBLIC_ADMIN_PATHS.has(pathname)) {
    return NextResponse.next()
  }

  const secret = getSessionSecret()
  const token = req.cookies.get(SESSION_COOKIE)?.value
  const session = await verifySession(token, secret)

  if (!session || !secret) {
    if (pathname.startsWith("/api/admin")) {
      return NextResponse.json({ error: "Sesi tidak valid atau telah berakhir." }, { status: 401 })
    }
    const loginUrl = new URL("/admin/login", req.url)
    return NextResponse.redirect(loginUrl)
  }

  // Sliding idle timeout: refresh last-seen timestamp on valid activity.
  const res = NextResponse.next()
  const refreshed = await signSession({ ...session, ls: Date.now() }, secret)
  res.cookies.set(SESSION_COOKIE, refreshed, sessionCookieOptions())
  return res
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
}
