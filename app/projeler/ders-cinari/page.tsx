import Link from "next/link";
import { Container } from "@/components/layout/container";
import CaseStudy from "@/content/projects/ders-cinari.mdx";
import { dersCinari } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: dersCinari.detailsPath,
  title: dersCinari.name,
  description: dersCinari.description,
});

export default function DersCinariPage() {
  return (
    <Container className="space-y-6 py-12">
      <Link
        href="/projeler"
        className="inline-block text-sm text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Tüm projeler
      </Link>
      <article className="space-y-8">
        <header className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {dersCinari.name}
          </h1>
          <p className="text-muted">{dersCinari.description}</p>
          <p className="font-mono text-sm text-muted">
            {dersCinari.technologies}
          </p>
          <a
            href={dersCinari.url}
            className="inline-block text-sm text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Ders Çınarı sitesini ziyaret et
          </a>
        </header>
        <div className="prose blog-prose max-w-none empty:hidden">
          <CaseStudy />
        </div>
      </article>
    </Container>
  );
}
