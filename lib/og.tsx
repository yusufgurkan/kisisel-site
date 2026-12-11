import { ImageResponse } from "next/og";
import { openGraphImageSize } from "@/lib/seo";
import { site } from "@/lib/site";

export function renderOpenGraphImage(title: string, label: string) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#F7F5EF",
        color: "#1A1A1A",
      }}
    >
      <div style={{ fontSize: 36, color: "#8A5A00" }}>{label}</div>
      <div
        style={{
          display: "block",
          marginTop: 26,
          fontSize: 72,
          lineHeight: 1.1,
          lineClamp: 4,
          wordBreak: "break-word",
        }}
      >
        {title}
      </div>
      <div style={{ marginTop: 36, fontSize: 27, color: "#5C574D" }}>
        {new URL(site.url).hostname}
      </div>
    </div>,
    openGraphImageSize,
  );
}
