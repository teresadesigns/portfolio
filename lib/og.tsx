import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// Share card for a case study, in the same style as the homepage card.
export function caseStudyCard(title: string, line: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#FAFAF9",
          color: "#262626",
          borderTop: "12px solid #0431E3",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#737373" }}>UX research case study</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 66, lineHeight: 1.12, letterSpacing: -1.5, maxWidth: 1000 }}>{title}</div>
          <div style={{ display: "flex", fontSize: 32, lineHeight: 1.4, marginTop: 28, color: "#525252", maxWidth: 960 }}>{line}</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#0431E3" }}>Teresa Yeh · teresayeh.xyz</div>
      </div>
    ),
    ogSize,
  );
}
