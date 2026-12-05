import { Award, Check, Cpu, Layers, ShieldCheck, Smartphone, Sparkles, Zap, type LucideIcon } from "lucide-react"

const ICONS: Record<string, LucideIcon> = {
  cpu: Cpu,
  award: Award,
  layers: Layers,
  smartphone: Smartphone,
  sparkles: Sparkles,
  check: Check,
  zap: Zap,
  "shield-check": ShieldCheck,
}

export function PillarIcon({ name, fallback = "sparkles", className }: { name?: string; fallback?: string; className?: string }) {
  const Icon = ICONS[name ?? ""] ?? ICONS[fallback] ?? Sparkles
  return <Icon className={className} aria-hidden="true" />
}
