import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { codeToHtml } from "shiki";
import { Callout } from "@/components/mdx/callout";
import { Figure } from "@/components/mdx/figure";
import type { SanityPost } from "@/lib/sanity";

type BodyBlock = SanityPost["body"][number];

export function PostImage({
  image,
  cover = false,
}: {
  image: Extract<BodyBlock, { _type: "image" }>;
  cover?: boolean;
}) {
  const url = new URL(image.src);
  const width = Math.min(image.width, 1600);
  url.searchParams.set("w", String(width));
  url.searchParams.set("auto", "format");

  return (
    <Figure
      src={url.href}
      alt={image.alt}
      width={width}
      height={Math.max(1, Math.round(width * image.height / image.width))}
      prioritizeImage={cover}
    >
      {image.caption}
    </Figure>
  );
}

const components = {
  types: {
    image: ({ value }) => <PostImage image={value} />,
    callout: ({ value }) => (
      <Callout title={value.title ?? undefined}>
        <p className="whitespace-pre-line">{value.text}</p>
      </Callout>
    ),
    async codeBlock({ value }) {
      const html = await codeToHtml(value.code, {
        lang: value.language,
        themes: { light: "github-light", dark: "github-dark" },
        defaultColor: false,
      });
      return <div dangerouslySetInnerHTML={{ __html: html }} />;
    },
  },
} satisfies PortableTextComponents<BodyBlock>;

export function SanityPostBody({ body }: { body: SanityPost["body"] }) {
  return <PortableText value={body} components={components} />;
}
