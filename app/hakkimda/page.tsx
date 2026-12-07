import { Container } from "@/components/layout/container";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/hakkimda",
  title: "Hakkımda",
  description: `${site.name}'ın eğitimi, staj deneyimi ve kullandığı teknolojiler.`,
});

export default function AboutPage() {
  const { profile, profileLinks } = site;

  return (
    <Container className="space-y-8 py-12">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight">Hakkımda</h1>
        <p>{profile.introduction}</p>
      </header>

      <section className="space-y-3" aria-labelledby="egitim-ve-deneyim">
        <h2 id="egitim-ve-deneyim" className="text-xl font-semibold">
          Eğitim ve deneyim
        </h2>
        <p>{profile.education}</p>
        <p>{profile.experience}</p>
        {profileLinks.cvHref && (
          <a
            href={profileLinks.cvHref}
            className="inline-block text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            CV’yi görüntüle (PDF)
          </a>
        )}
      </section>

      <section className="space-y-3" aria-labelledby="teknolojiler">
        <h2 id="teknolojiler" className="text-xl font-semibold">
          Teknolojiler
        </h2>
        <ul className="flex flex-wrap gap-2 font-mono text-sm text-muted">
          {profile.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-md border border-border bg-surface px-2.5 py-1"
            >
              {technology}
            </li>
          ))}
        </ul>
      </section>

      {profileLinks.emailHref && (
        <section className="space-y-3" aria-labelledby="iletisim">
          <h2 id="iletisim" className="text-xl font-semibold">
            İletişim
          </h2>
          <a
            href={profileLinks.emailHref}
            className="inline-block text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {profileLinks.emailHref.slice("mailto:".length)}
          </a>
        </section>
      )}
    </Container>
  );
}
