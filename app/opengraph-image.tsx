import { ImageResponse } from "next/og";

export const alt = "Solubrix: Solutions, built brick by brick.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const bricks = [];
  for (let r = 0; r < 9; r++) {
    for (let c = -1; c < 14; c++) {
      bricks.push(
        <div
          key={`${r}-${c}`}
          style={{
            position: "absolute",
            left: c * 96 + (r % 2 ? 48 : 0),
            top: r * 40,
            width: 96,
            height: 40,
            border: "1px solid rgba(247,243,232,0.06)",
          }}
        />,
      );
    }
  }
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b1f18",
          color: "#f7f3e8",
          padding: 72,
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ position: "absolute", inset: 0, display: "flex" }}>{bricks}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: "#0e2a20", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #f2c14e", color: "#f2c14e", fontSize: 34, fontWeight: 900 }}>
            S
          </div>
          <div style={{ fontSize: 40, fontWeight: 900, letterSpacing: -1.5 }}>Solubrix</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, fontWeight: 900, lineHeight: 1.02, letterSpacing: -3, maxWidth: 900 }}>
            Solutions, built brick by brick.
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#b9cbbf" }}>
            Websites · Management systems · AI employees · Abuja, Nigeria
          </div>
        </div>
        <div style={{ position: "absolute", right: 72, bottom: 72, width: 140, height: 10, background: "#f2c14e", borderRadius: 4 }} />
      </div>
    ),
    size,
  );
}
