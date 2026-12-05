#!/usr/bin/env node
import { randomBytes, scryptSync } from "node:crypto"

const password = process.argv[2]
if (!password || password.length < 8) {
  console.error("Usage: node scripts/hash-password.mjs <password-minimal-8-karakter>")
  process.exit(1)
}

const salt = randomBytes(16).toString("hex")
const hash = scryptSync(password, Buffer.from(salt, "hex"), 64, { N: 16384, r: 8, p: 1 }).toString("hex")
console.log(`scrypt$${salt}$${hash}`)
