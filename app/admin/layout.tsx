import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admin Portal — V91 Virtu Digital Solution",
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-navy-950 text-chrome-100">{children}</div>
}
