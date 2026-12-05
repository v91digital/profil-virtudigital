import { getSiteData } from "@/lib/content"
import { SiteApp } from "@/components/site/site-app"

export default async function Page() {
  const data = await getSiteData()
  return <SiteApp data={data} />
}
