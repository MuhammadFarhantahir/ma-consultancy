import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt =
  "MA Consultancy — Visa consultants for USA, Canada, Australia, Europe & New Zealand";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#05050f",
          backgroundImage:
            "radial-gradient(circle at 15% 10%, rgba(59,130,246,0.35), transparent 45%), radial-gradient(circle at 85% 30%, rgba(139,92,246,0.35), transparent 45%), radial-gradient(circle at 50% 100%, rgba(217,70,239,0.28), transparent 50%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #3b82f6, #8b5cf6, #d946ef)",
              color: "#fff",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            MA
          </div>
          <div style={{ display: "flex", color: "#fff", fontSize: 34, fontWeight: 700 }}>
            MA Consultancy
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              color: "#ffffff",
              fontSize: 92,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -3,
            }}
          >
            From Pakistan,
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 92,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -3,
              backgroundImage: "linear-gradient(100deg, #60a5fa, #a78bfa, #e879f9)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            to anywhere.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            color: "rgba(228,228,231,0.75)",
            fontSize: 30,
          }}
        >
          Visa consultants · USA · Canada · Australia · Europe · New Zealand
        </div>
      </div>
    ),
    { ...size }
  );
}
