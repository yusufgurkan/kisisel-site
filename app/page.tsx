import { DeskArt } from "@/components/home/desk-art";
import { PostList } from "@/components/blog/post-list";
import Link from "next/link";
import { Services } from "@/components/home/services";
import { SkillGroups } from "@/components/home/skill-groups";
import { ActivityPanel } from "@/components/layout/activity-panel";
import { ProjectCard } from "@/components/projects/project-card";
import { JsonLd } from "@/components/seo/json-ld";
import { dersCinari, projects } from "@/lib/projects";
import { getSanityContent } from "@/lib/sanity";
import { pageMetadata, person } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/",
  title: site.name,
  description: site.description,
});

export default async function Home() {
  const { introduction } = await getSanityContent();
  const otherProjects = projects.filter(({ slug }) => slug !== dersCinari.slug);
  const { cvHref, emailHref } = site.profileLinks;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...person,
          sameAs: site.social.map(({ href }) => href),
        }}
      />
      <div className="mx-auto grid w-full max-w-3xl gap-8 px-4 py-8 sm:px-6 sm:py-12 xl:max-w-none xl:grid-cols-[minmax(0,1fr)_17rem] xl:gap-7 xl:pr-0 xl:pl-8">
        <div className="min-w-0 space-y-10">
          <header className="profile-hero grid items-center sm:grid-cols-[1.4fr_1fr]">
            <div className="space-y-5">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-accent-text">Web geliştirici</p>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl 2xl:text-6xl">{site.name}</h1>
              <p className="max-w-[43ch] text-base leading-7 text-muted sm:text-lg">
                {introduction ?? site.profile.introduction}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {emailHref && (
                <a href={emailHref} className="action-link action-link-primary">
                  Projenizi konuşalım <span aria-hidden="true">↗</span>
                </a>
              )}
              {cvHref && <a href={cvHref} className="action-link">CV (PDF)</a>}
            </div>
            </div>
            <DeskArt />
          </header>

          <section className="home-projects space-y-4" aria-labelledby="projeler">
            <div className="flex items-center justify-between gap-2">
              <h2 id="projeler" className="text-2xl font-bold tracking-tight">Seçili projeler</h2>
              <Link href="/projeler" className="title-link text-sm">Tüm projeler ↗</Link>
            </div>
            <ProjectCard image={dersCinari.image} tone={dersCinari.tone} prioritizeImage>
              <div className="space-y-2.5">
                <h3 className="text-xl font-semibold">{dersCinari.name}</h3>
                <p className="text-muted">{dersCinari.description}</p>
                <p className="font-mono text-sm text-muted">{dersCinari.technologies}</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <Link href={`/projeler/${dersCinari.slug}`} className="action-link">
                    Vaka çalışmasını oku <span aria-hidden="true">→</span>
                  </Link>
                  <a href={dersCinari.url} target="_blank" rel="noopener noreferrer" className="title-link text-sm">
                    Canlı uygulama <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (yeni sekmede açılır)</span>
                  </a>
                </div>
              </div>
            </ProjectCard>
            <ul className="grid gap-3 sm:grid-cols-2">
              {otherProjects.map(({ slug, name, description, status, image, tone }) => (
                <li key={slug}>
                  <ProjectCard image={image} tone={tone} variant="tile">
                    <div className="space-y-2">
                      <h3>
                        <Link href={`/projeler/${slug}`} className="title-link">
                          {name} <span aria-hidden="true">→</span>
                        </Link>
                      </h3>
                      <p className="text-sm leading-6 text-muted">{description}</p>
                      {status && <p className="text-sm font-medium text-muted">{status}</p>}
                    </div>
                  </ProjectCard>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight">Son yazılar</h2>
              <Link href="/blog" className="title-link text-sm">Tüm yazılar ↗</Link>
            </div>
            <PostList limit={3} />
          </section>

          <section className="space-y-4" aria-labelledby="hizmetler">
            <h2 id="hizmetler" className="text-2xl font-bold tracking-tight">Hizmetler</h2>
            <Services />
          </section>

          <section className="space-y-4" aria-labelledby="yetenekler">
            <h2 id="yetenekler" className="text-2xl font-bold tracking-tight">Yetenekler</h2>
            <SkillGroups />
          </section>
        </div>
        <ActivityPanel />
      </div>
    </>
  );
}
