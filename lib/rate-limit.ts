import "server-only"

export const MAX_ATTEMPTS = 5
export const LOCKOUT_MS = 5 * 60 * 1000

type Entry = { fails: number; lockedUntil: number }

const globalStore = globalThis as unknown as { __v91LoginAttempts?: Map<string, Entry> }
const attempts = (globalStore.__v91LoginAttempts ??= new Map<string, Entry>())

export function getLockout(key: string) {
  const entry = attempts.get(key)
  if (!entry) return 0
  const remaining = entry.lockedUntil - Date.now()
  if (remaining <= 0 && entry.lockedUntil !== 0) {
    attempts.delete(key)
    return 0
  }
  return Math.max(0, remaining)
}

export function registerFailure(key: string) {
  const entry = attempts.get(key) ?? { fails: 0, lockedUntil: 0 }
  entry.fails += 1
  if (entry.fails >= MAX_ATTEMPTS) entry.lockedUntil = Date.now() + LOCKOUT_MS
  attempts.set(key, entry)
  return { remainingAttempts: Math.max(0, MAX_ATTEMPTS - entry.fails), lockedMs: getLockout(key) }
}

export function clearFailures(key: string) {
  attempts.delete(key)
}
