import { redirect } from "next/navigation"
import { requireAdmin } from "@/lib/admin-guard"
import { getSiteData, getStorageMode } from "@/lib/content"
import { isBlobConfigured } from "@/lib/media"
import { AdminDashboard } from "@/components/admin/admin-dashboard"

export const dynamic = "force-dynamic"

export default async function AdminPage() {
  const session = await requireAdmin()
  if (!session) {
    redirect("/admin/login")
  }

  const [data, storageMode] = await Promise.all([getSiteData(), Promise.resolve(getStorageMode())])

  return (
    <AdminDashboard
      initialData={data}
      storageMode={storageMode}
      blobConfigured={isBlobConfigured()}
      adminUsername={session.u}
    />
  )
}
