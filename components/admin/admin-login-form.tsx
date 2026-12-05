"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Lock, LogIn, ShieldAlert } from "lucide-react"

export function AdminLoginForm({ configReady }: { configReady: boolean }) {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      })
      const json = (await res.json()) as { error?: string }
      if (!res.ok) {
        setError(json.error || "Login gagal.")
        return
      }
      router.replace("/admin")
      router.refresh()
    } catch {
      setError("Terjadi kesalahan jaringan. Coba lagi.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md glass-card static-card gold-top-accent rounded-3xl p-7 sm:p-8 border border-white/10">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-11 h-11 rounded-2xl bg-gold-500/15 border border-gold-400/30 flex items-center justify-center text-gold-400">
          <Lock className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-white">Portal Admin V91</h1>
          <p className="text-xs text-chrome-400">Autentikasi Server-Side • Auto-Lock 15 Menit</p>
        </div>
      </div>

      {!configReady && (
        <div className="mb-5 rounded-2xl border border-amber-400/40 bg-amber-500/10 p-4 text-xs text-amber-200 flex gap-2.5">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
          <div>
            <p className="font-semibold mb-1">Environment Variables Belum Lengkap</p>
            <p className="text-amber-200/80 leading-relaxed">
              Tambahkan <code className="text-amber-300">ADMIN_USERNAME</code>, <code className="text-amber-300">ADMIN_PASSWORD_HASH</code>, dan{" "}
              <code className="text-amber-300">SESSION_SECRET</code> (min. 32 karakter) di Settings Vercel / <code className="text-amber-300">.env.local</code>.
            </p>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-xs text-red-200">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="admin-username" className="block text-xs font-semibold text-chrome-300 mb-1.5">
            Username
          </label>
          <input
            id="admin-username"
            type="text"
            required
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Masukkan username admin"
            className="w-full px-4 py-2.5 rounded-xl bg-navy-950/90 border border-white/15 text-sm text-white placeholder-chrome-400/60 focus:outline-none focus:border-gold-400"
          />
        </div>

        <div>
          <label htmlFor="admin-password" className="block text-xs font-semibold text-chrome-300 mb-1.5">
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Masukkan password"
            className="w-full px-4 py-2.5 rounded-xl bg-navy-950/90 border border-white/15 text-sm text-white placeholder-chrome-400/60 focus:outline-none focus:border-gold-400"
          />
        </div>

        <button
          type="submit"
          disabled={loading || !configReady}
          className="mt-2 w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-navy-950 font-bold text-sm flex items-center justify-center gap-2 hover:brightness-105 disabled:opacity-50 transition"
        >
          <LogIn className="w-4 h-4" />
          {loading ? "Memverifikasi..." : "Masuk ke Portal Admin"}
        </button>
      </form>
    </div>
  )
}
