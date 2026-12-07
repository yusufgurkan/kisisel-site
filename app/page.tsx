import Link from "next/link";
import { PostDate } from "@/components/blog/post-date";
import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/projects/project-card";
import { JsonLd } from "@/components/seo/json-ld";
import { getDiscoverablePosts } from "@/lib/content";
import { dersCinari } from "@/lib/projects";
import { pageMetadata, person } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/",
  title: site.name,
  description: site.description,
});

export default function Home() {
  const recentPosts = getDiscoverablePosts().slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...person,
          sameAs: site.social.map(({ href }) => href),
        }}
      />
      <Container className="space-y-12 py-12">
        <section className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight">{site.name}</h1>
          <p>
            {site.profile.introduction} {site.profile.education}
          </p>
          <p>{site.profile.experience}</p>
          <p className="font-mono text-sm text-muted">
            {site.profile.technologies.join(" · ")}
          </p>
        </section>

        <section className="space-y-4" aria-labelledby="projeler">
          <h2 id="projeler" className="text-xl font-semibold">
            Projeler
          </h2>
          <ProjectCard image={dersCinari.image}>
            <h3 className="font-semibold">
              <a
                href={dersCinari.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {dersCinari.name}
                <span className="sr-only"> (yeni sekmede açılır)</span>
              </a>
            </h3>
            <p className="mt-2 text-muted">{dersCinari.description}</p>
            <p className="mt-3 font-mono text-sm text-muted">
              {dersCinari.technologies}
            </p>
          </ProjectCard>
          <Link
            href="/projeler"
            className="inline-block text-sm text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Tüm projeler
          </Link>
        </section>

        <section className="space-y-4" aria-labelledby="yazilar">
          <h2 id="yazilar" className="text-xl font-semibold">
            Son yazılar
          </h2>
          {recentPosts.length === 0 ? (
            <p className="text-muted">Yazılar yakında.</p>
          ) : (
            <ul className="space-y-3">
              {recentPosts.map(({ slug, meta }) => (
                <li key={slug}>
                  <Link
                    href={`/blog/${slug}`}
                    className="text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {meta.title}
                  </Link>
                  <div><PostDate date={meta.date} /></div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </Container>
    </>
  );
}
