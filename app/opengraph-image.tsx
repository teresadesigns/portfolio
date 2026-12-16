import { ImageResponse } from "next/og";

export const alt = "Teresa Yeh — UX Researcher";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#FAFAF9",
          color: "#525252",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 40, color: "#8A8A8A" }}>[teresa yeh]</div>
        <div style={{ fontSize: 64, fontWeight: 600, marginTop: 30, lineHeight: 1.15, letterSpacing: -1.5 }}>
          studies what stands between people and the support they need.
        </div>
        <div style={{ fontSize: 28, marginTop: 40 }}>
          UX Researcher · MS HCDE, University of Washington
        </div>
      </div>
    ),
    size,
  );
}
