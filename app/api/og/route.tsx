import { ImageResponse } from "next/og"
import { getSiteData } from "@/lib/content"

export const runtime = "nodejs"

export async function GET() {
  const { brand } = await getSiteData()

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #050914 0%, #0B1120 55%, #161F36 100%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top gold accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "6px",
            background: "linear-gradient(90deg, #D97706, #F59E0B, #FCD34D, #F59E0B)",
            display: "flex",
          }}
        />

        {/* Header badge */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid rgba(245, 158, 11, 0.45)",
              background: "rgba(245, 158, 11, 0.12)",
              color: "#FCD34D",
              fontSize: "20px",
              fontWeight: 700,
              letterSpacing: "1px",
            }}
          >
            {brand.shortName} • {brand.fullName}
          </div>
          <div style={{ fontSize: "20px", color: "#94A3B8", fontWeight: 600 }}>
            Official Company Profile • {brand.foundedYear}
          </div>
        </div>

        {/* Main headline & tagline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "1040px" }}>
          <div style={{ fontSize: "58px", fontWeight: 900, lineHeight: 1.12, color: "#FFFFFF", display: "flex", flexWrap: "wrap" }}>
            <span>{brand.heroHeadline} </span>
            <span style={{ color: "#FBBF24", marginLeft: "14px" }}>{brand.heroSubHeadline}</span>
          </div>
          <div style={{ fontSize: "26px", lineHeight: 1.4, color: "#CBD5E1", maxWidth: "960px" }}>
            {brand.tagline}
          </div>
        </div>

        {/* Footer info */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "22px",
          }}
        >
          <div style={{ color: "#FCD34D", fontWeight: 700 }}>www.virtudigital.my.id</div>
          <div style={{ color: "#94A3B8" }}>
            WhatsApp: {brand.whatsappDisplay} • 50+ Modul Custom
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  )
}
