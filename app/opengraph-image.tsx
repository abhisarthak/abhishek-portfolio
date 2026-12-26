import { ImageResponse } from "next/og";

export const alt =
  "Abhishek Kumar - AI and Decision Intelligence";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px",
          background: "#F5FAF9",
          color: "#172033",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 100,
              height: 100,
              borderRadius: 20,
              background: "#0F766E",
              color: "#FFFFFF",
              fontSize: 44,
              fontWeight: 700,
            }}
          >
            AK.
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, fontWeight: 700 }}>
              Abhishek Kumar
            </div>
            <div style={{ fontSize: 22, color: "#475569" }}>
              IIT Kharagpur · M.Tech ORDA
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 70,
            fontWeight: 700,
            letterSpacing: "-2px",
            lineHeight: 1.12,
          }}
        >
          <span>From complex data</span>
          <span style={{ color: "#0F766E" }}>
            to better decisions.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            borderTop: "2px solid #CCE2DF",
            paddingTop: 22,
          }}
        >
          <div style={{ fontSize: 29, color: "#0F766E" }}>
            AI &amp; Decision Intelligence
          </div>
          <div style={{ fontSize: 23, color: "#475569" }}>
            Machine Learning · Operations Research · Applied AI
          </div>
        </div>
      </div>
    ),
    size
  );
}
