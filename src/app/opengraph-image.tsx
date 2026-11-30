import { ImageResponse } from "next/og";

export const alt = "Sosyal İlerleyiş Partisi — Para değil, yetenek.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0F2A3A",
          color: "#F7F4EE",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, color: "#E2553B" }}>
          SOSYAL İLERLEYİŞ PARTİSİ
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05 }}>
            Para değil, yetenek.
          </div>
          <div style={{ fontSize: 28, color: "rgba(247,244,238,0.75)", maxWidth: 800 }}>
            Üretim, liyakat ve özgürlük.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
