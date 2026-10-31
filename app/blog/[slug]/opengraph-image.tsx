import { ImageResponse } from "next/og";

export const alt = "Blog yazısı";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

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
        fontSize: 40,
      }}
    >
      <div>Blog · Yusuf Gürkan</div>
      <div style={{ fontSize: 72, marginTop: 24 }}>{slug}</div>
    </div>,
    { ...size },
  );
}

export function generateStaticParams() {
  return [{ slug: "merhaba-dunya" }];
}
