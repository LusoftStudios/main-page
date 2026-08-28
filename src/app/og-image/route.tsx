import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "64px",
          background: "linear-gradient(135deg, #F8F9FC 0%, #F1F3F8 50%, #E9E8FF 100%)",
          color: "#171A22",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "28px",
            marginBottom: "36px",
          }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 16,
              border: "2px solid #4F46E5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#FFFFFF",
            }}
          >
            <svg width="44" height="44" viewBox="0 0 48 48" fill="none">
              <path d="M13 11h8v18h14v8H13L21 29Z" fill="#4F46E5" />
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 52, fontWeight: 700 }}>LuSoft Studios</span>
            <span style={{ fontSize: 16, color: "#4F46E5", letterSpacing: 5, marginTop: 6 }}>
              CUSTOM SOFTWARE DEVELOPMENT
            </span>
          </div>
        </div>
        <p
          style={{
            fontSize: 28,
            color: "#626979",
            maxWidth: 860,
            lineHeight: 1.45,
          }}
        >
          Web apps, mobile products, cloud infrastructure & AI automation for startups and enterprises
        </p>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
