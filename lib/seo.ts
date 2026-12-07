import type { Metadata } from "next";
import { site } from "@/lib/site";

export const openGraphImageSize = { width: 1200, height: 630 };

export function absoluteUrl(path: string) {
  return new URL(path, site.url).href;
}

export function openGraphImagePath(path: string) {
  return `${path === "/" ? "" : path}/og.png`;
}

export const person = {
  "@type": "Person",
  "@id": absoluteUrl("/#yusuf-gurkan"),
  name: site.name,
  url: absoluteUrl("/hakkimda"),
};

export function pageMetadata({
  path,
  title,
  description,
  publishedTime,
  noIndex,
}: {
  path: string;
  title: string;
  description: string;
  publishedTime?: string;
  noIndex?: boolean;
}): Metadata {
  const image = {
    url: openGraphImagePath(path),
    type: "image/png",
    alt: title,
    ...openGraphImageSize,
  };

  return {
    title: path === "/" ? title : `${title} | ${site.name}`,
    description,
    alternates: { canonical: path },
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      ...(publishedTime ? { type: "article", publishedTime } : { type: "website" }),
      title,
      description,
      siteName: site.name,
      locale: "tr_TR",
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
