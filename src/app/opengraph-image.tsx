import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "LBM CBSE School for Girls — In the Light of Islam";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#091a13",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-end",
          padding: "60px 72px",
          fontFamily: "serif",
        }}
      >
        {/* Gold accent line */}
        <div style={{ width: 60, height: 3, background: "#c9a84c", marginBottom: 24, borderRadius: 2 }} />

        <div style={{ fontSize: 48, fontWeight: 300, color: "white", lineHeight: 1.1, marginBottom: 12 }}>
          Latheefa Beevi Memorial
        </div>
        <div style={{ fontSize: 52, fontWeight: 700, color: "#d4aa4a", lineHeight: 1.1, marginBottom: 16 }}>
          CBSE School for Girls
        </div>
        <div style={{ fontSize: 22, color: "#9ca3af", fontStyle: "italic", marginBottom: 32 }}>
          &ldquo;In the Light of Islam&rdquo; — Ayathil, Kollam
        </div>

        <div style={{ display: "flex", gap: 24 }}>
          {["LKG – 10th", "CBSE Affiliated", "Girls Only", "Kollam, Kerala"].map((t) => (
            <div
              key={t}
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 999,
                padding: "8px 18px",
                fontSize: 14,
                color: "#d1d5db",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}