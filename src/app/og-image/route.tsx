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
          background:
            "linear-gradient(135deg, #0a0a0b 0%, #1a1a1d 50%, #0a0a0b 100%)",
          color: "#fafafa",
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
              borderRadius: 18,
              border: "2px solid #6366f1",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#111116",
              position: "relative",
            }}
          >
            <svg
              width="44"
              height="44"
              viewBox="0 0 48 48"
              fill="none"
            >
              <path
                d="M13 11h8v18h14v8H13L21 29Z"
                fill="url(#ogGradient)"
              />
              <defs>
                <linearGradient
                  id="ogGradient"
                  x1="8"
                  y1="8"
                  x2="40"
                  y2="40"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#fafafa" />
                  <stop offset="0.5" stopColor="#a1a1aa" />
                  <stop offset="1" stopColor="#6366f1" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 52, fontWeight: 700 }}>LuSoft Studios</span>
            <span style={{ fontSize: 18, color: "#6366f1", letterSpacing: 6, marginTop: 4 }}>
              CUSTOM SOFTWARE DEVELOPMENT
            </span>
          </div>
        </div>
        <p
          style={{
            fontSize: 30,
            color: "#a1a1aa",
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
