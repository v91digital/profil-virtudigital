import "server-only"
import { cookies } from "next/headers"
import { SESSION_COOKIE, getSessionSecret, verifySession } from "./session"

// Defense in depth: middleware already blocks unauthenticated requests, but every
// admin handler re-verifies the session itself.
export async function requireAdmin() {
  const store = await cookies()
  return verifySession(store.get(SESSION_COOKIE)?.value, getSessionSecret())
}

export function isSameOrigin(req: Request) {
  const origin = req.headers.get("origin")
  if (!origin) return false
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host")
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

export function adminConfigReady() {
  return Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD_HASH && getSessionSecret())
}
