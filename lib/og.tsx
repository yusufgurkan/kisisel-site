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
        background: "#EAF5EB",
        color: "#202D25",
      }}
    >
      <div style={{ fontSize: 36, color: "#23793F" }}>{label}</div>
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
      <div style={{ marginTop: 36, fontSize: 27, color: "#52635A" }}>
        {new URL(site.url).hostname}
      </div>
    </div>,
    openGraphImageSize,
  );
}
