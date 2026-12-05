import { redirect } from "next/navigation"
import { adminConfigReady, requireAdmin } from "@/lib/admin-guard"
import { AdminLoginForm } from "@/components/admin/admin-login-form"

export const dynamic = "force-dynamic"

export default async function AdminLoginPage() {
  const session = await requireAdmin()
  if (session) {
    redirect("/admin")
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-12">
      <AdminLoginForm configReady={adminConfigReady()} />
    </main>
  )
}
