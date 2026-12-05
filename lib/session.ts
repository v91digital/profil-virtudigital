// Edge-compatible (Web Crypto only) so it can run inside middleware.ts.
export const SESSION_COOKIE = "v91_admin_session"
export const IDLE_TIMEOUT_MS = 15 * 60 * 1000
export const ABSOLUTE_TIMEOUT_MS = 8 * 60 * 60 * 1000

export type SessionPayload = { u: string; iat: number; ls: number }

const encoder = new TextEncoder()

function b64url(bytes: Uint8Array) {
  let bin = ""
  for (const b of bytes) bin += String.fromCharCode(b)
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
}

function fromB64url(str: string) {
  const pad = str.length % 4 === 0 ? "" : "=".repeat(4 - (str.length % 4))
  const bin = atob(str.replace(/-/g, "+").replace(/_/g, "/") + pad)
  return Uint8Array.from(bin, (c) => c.charCodeAt(0))
}

async function hmacKey(secret: string) {
  return crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
    "verify",
  ])
}

export function getSessionSecret() {
  const secret = process.env.SESSION_SECRET
  return secret && secret.length >= 32 ? secret : null
}

export async function signSession(payload: SessionPayload, secret: string) {
  const body = b64url(encoder.encode(JSON.stringify(payload)))
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", await hmacKey(secret), encoder.encode(body)))
  return `${body}.${b64url(sig)}`
}

export async function verifySession(token: string | undefined, secret: string | null) {
  if (!token || !secret) return null
  const [body, sig] = token.split(".")
  if (!body || !sig) return null
  try {
    const valid = await crypto.subtle.verify(
      "HMAC",
      await hmacKey(secret),
      fromB64url(sig),
      encoder.encode(body),
    )
    if (!valid) return null
    const payload = JSON.parse(new TextDecoder().decode(fromB64url(body))) as SessionPayload
    const now = Date.now()
    if (typeof payload.ls !== "number" || now - payload.ls > IDLE_TIMEOUT_MS) return null
    if (typeof payload.iat !== "number" || now - payload.iat > ABSOLUTE_TIMEOUT_MS) return null
    if (payload.u !== process.env.ADMIN_USERNAME) return null
    return payload
  } catch {
    return null
  }
}

export function sessionCookieOptions() {
  const isProd = process.env.NODE_ENV === "production"
  return {
    httpOnly: true,
    secure: true,
    // Lax in production as required. In development the v0 preview runs inside a
    // cross-site iframe, where Lax cookies are never sent, so None is used there.
    sameSite: (isProd ? "lax" : "none") as "lax" | "none",
    path: "/",
    maxAge: IDLE_TIMEOUT_MS / 1000,
  }
}
