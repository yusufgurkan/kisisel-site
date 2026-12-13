import Image from "next/image";
import { ProjectArt } from "@/components/projects/project-art";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import CaseStudy from "@/content/projects/ders-cinari.mdx";
import { dersCinari, getProject, projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projeler/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return pageMetadata({
    path: `/projeler/${slug}`,
    title: project.name,
    description: project.description,
  });
}

export default async function ProjectPage({ params }: PageProps<"/projeler/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const screens = slug === dersCinari.slug ? [
    { src: "/projeler/ders-cinari/haftalik-plan.webp", width: 960, height: 1177, alt: "Haftalık çalışma saatleri ve örnek ders planı" },
    { src: "/projeler/ders-cinari/mobil-ders-kartlari.webp", width: 640, height: 2051, alt: "Mobilde sınav tarihleri ve konu takibi" },
  ] : slug === "gurkan-mobilya" ? [
    { src: "/projeler/kartlar/katalog.webp", width: 1360, height: 850, alt: "Katalogda adalı mutfak ve kategori filtreleri" },
    { src: "/projeler/kartlar/mutfak.webp", width: 1360, height: 850, alt: "Mutfak planlayıcısında yerleşim seçimi" },
  ] : [
    { src: "/projeler/kartlar/servis.webp", width: 1360, height: 548, alt: "Servis kaydından araç karnesine giden adımlar" },
    { src: "/projeler/kartlar/arac-karnesi.webp", width: 1360, height: 599, alt: "Örnek araç karnesinde bakım takibi" },
  ];

  return (
    <Container className="space-y-8 py-10">
      <Link href="/projeler" className="title-link text-sm">‹ Tüm projeler</Link>
      <article className="space-y-9">
        <header className="space-y-4">
          <p className="text-sm font-semibold text-accent-text">
            {project.category}{project.status && ` · ${project.status}`}
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{project.name}</h1>
          <p className="text-lg leading-8 text-muted">{project.description}</p>
          <a className={`tone-${project.tone} block overflow-hidden rounded-2xl`} href={project.image.src} target="_blank" rel="noopener noreferrer" aria-label="Kapak ekran görüntüsünü büyüt">
            <ProjectArt project={project} />
          </a>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted">{project.technologies}</p>
            <a href={project.url} className="action-link action-link-primary">
              Siteyi ziyaret et <span aria-hidden="true">↗</span>
            </a>
          </div>
        </header>
        <div className="prose blog-prose max-w-none text-[1.075rem] leading-8">
          {slug === dersCinari.slug && <CaseStudy />}
          {project.sections.map(({ title, text }) => (
            <section key={title}><h2>{title}</h2><p>{text}</p></section>
          ))}
        </div>
        <section className="space-y-5">
          <h2 className="text-2xl font-bold">Ekran görüntüleri</h2>
          <div className={slug === dersCinari.slug ? "grid items-start gap-5 sm:grid-cols-[2fr_1fr]" : "grid gap-7"}>
            {screens.map(screen => (
              <a href={screen.src} key={screen.src} target="_blank" rel="noopener noreferrer" className="group block space-y-2">
                <Image {...screen} alt={screen.alt} className="h-auto w-full rounded-xl border border-border" />
                <span className="block text-sm text-muted group-hover:underline">{screen.alt} · Büyüt ↗</span>
              </a>
            ))}
          </div>
        </section>
      </article>
      <nav aria-label="Diğer projeler" className="flex flex-wrap justify-between gap-4 border-t border-border pt-6">
        {projects.filter(item => item.slug !== slug).map(item => (
          <Link key={item.slug} className="title-link" href={`/projeler/${item.slug}`}>{item.name} ↗</Link>
        ))}
      </nav>
    </Container>
  );
}
