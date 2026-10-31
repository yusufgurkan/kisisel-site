import { ImageResponse } from "next/og";

export const alt = "Yusuf Gürkan — kişisel site";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#ECF7EF",
        color: "#1C1F1D",
        fontSize: 72,
      }}
    >
      <div>Yusuf Gürkan</div>
      <div style={{ fontSize: 40, marginTop: 24 }}>
        Türkçe test: Çınar Şükrü Ğİı öÖüÜ
      </div>
    </div>,
    { ...size },
  );
}
