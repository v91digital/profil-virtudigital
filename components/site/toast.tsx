"use client"

import { createContext, useCallback, useContext, useState } from "react"
import { AlertCircle, CheckCircle2, ShieldAlert } from "lucide-react"

export type ToastType = "success" | "error" | "warning"
type Toast = { id: number; msg: string; type: ToastType }

const ToastContext = createContext<(msg: string, type?: ToastType) => void>(() => {})

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const show = useCallback((msg: string, type: ToastType = "success") => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, msg, type }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800)
  }, [])

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div
        className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 max-w-sm w-[calc(100%-2.5rem)] pointer-events-none"
        role="status"
        aria-live="polite"
      >
        {toasts.map((t) => {
          const Icon = t.type === "error" ? AlertCircle : t.type === "warning" ? ShieldAlert : CheckCircle2
          const tone =
            t.type === "error"
              ? "bg-red-950/95 border-red-500/50 text-red-100"
              : t.type === "warning"
                ? "bg-amber-950/95 border-amber-500/50 text-amber-100"
                : "bg-navy-900/95 border-gold-400/40 text-chrome-100"
          return (
            <div
              key={t.id}
              className={`page-enter pointer-events-auto flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs shadow-2xl backdrop-blur-md ${tone}`}
            >
              <Icon className="w-4 h-4 shrink-0 mt-0.5 text-gold-400" aria-hidden="true" />
              <span className="leading-relaxed">{t.msg}</span>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}
