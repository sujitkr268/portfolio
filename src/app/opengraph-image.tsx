import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const alt = "Sujit Kumar — Full-Stack & Applied AI Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090B",
          padding: "64px",
          color: "#F4F4F5",
          border: "2px solid rgba(255,255,255,0.1)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "22px",
            color: "#5E6AD2",
            letterSpacing: "0.14em",
          }}
        >
          <span>
            {PROFILE.brandHandle} {"//"} {PROFILE.handle}
          </span>
          <span style={{ color: "#94A3B8" }}>CGPA: 9.06 / 10.0</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "74px", fontWeight: 700, lineHeight: 1.02 }}>
            {PROFILE.name}
          </div>
          <div style={{ fontSize: "34px", color: "#FF4B4B", fontWeight: 600 }}>
            {PROFILE.headline}
          </div>
          <div style={{ fontSize: "24px", color: "#A1A1AA", maxWidth: "960px" }}>
            {PROFILE.subHeadline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#A1A1AA",
          }}
        >
          <span>NEXT.JS 16 • FASTAPI • GEMINI &amp; OLLAMA • WEB3</span>
          <span style={{ color: "#5E6AD2" }}>DURGAPUR / HALDIA, IN</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
