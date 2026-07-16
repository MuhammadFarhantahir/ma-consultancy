import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt =
  "MA Consultant — Visa & Immigration Services for USA, Canada, Australia, Europe & New Zealand";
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
          backgroundColor: "#f7f5f1",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "5px solid #c8102e",
              color: "#16305e",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            MA
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", color: "#16305e", fontSize: 30, fontWeight: 700 }}>
              MA CONSULTANT
            </div>
            <div
              style={{
                display: "flex",
                color: "#c8102e",
                fontSize: 15,
                letterSpacing: 5,
              }}
            >
              VISA & IMMIGRATION SERVICES
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              color: "#16305e",
              fontSize: 84,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -2,
            }}
          >
            We Make Your
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 24,
              color: "#16305e",
              fontSize: 84,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -2,
            }}
          >
            Global Dreams
            <span style={{ color: "#c8102e", fontStyle: "italic" }}>
              Possible.
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            color: "#5b6472",
            fontSize: 28,
          }}
        >
          Visa consultants · USA · Canada · Australia · Europe · New Zealand
        </div>
      </div>
    ),
    { ...size }
  );
}
