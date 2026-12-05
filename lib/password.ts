import "server-only"
import { scryptSync, timingSafeEqual, createHash } from "node:crypto"

// ADMIN_PASSWORD_HASH format: scrypt$<saltHex>$<hashHex>  (generate with `pnpm hash-password`)
export function verifyPassword(password: string, stored: string) {
  const parts = stored.split("$")
  if (parts.length !== 3 || parts[0] !== "scrypt") return false
  const salt = Buffer.from(parts[1], "hex")
  const expected = Buffer.from(parts[2], "hex")
  const actual = scryptSync(password, salt, expected.length, { N: 16384, r: 8, p: 1 })
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}

export function safeEqualString(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest()
  const hb = createHash("sha256").update(b).digest()
  return timingSafeEqual(ha, hb)
}
