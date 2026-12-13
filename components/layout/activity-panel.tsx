import Link from "next/link";
import { PostDate } from "@/components/blog/post-date";
import { getDiscoverablePosts } from "@/lib/content";
import { getRecentRepositories } from "@/lib/github";
import { getSanityContent } from "@/lib/sanity";
import { site } from "@/lib/site";

const firstPost = {
  title: "Ders Çınarı nasıl ortaya çıktı?",
  href: "https://tr.linkedin.com/posts/yusuf-gurkan_ders%C3%A7%C4%B1nar%C4%B1-edtech-e%C4%9Fitim-activity-7520877467839152128-gjnc",
  date: "2026-10-27",
};

export async function ActivityPanel() {
  const [posts, repositories, { linkedinPosts }] = await Promise.all([
    getDiscoverablePosts(), getRecentRepositories(), getSanityContent(),
  ]);
  const [github, linkedin] = site.social;
  const groups = [
    {
      title: "Son yazılar", href: "/blog", tone: "tone-peach",
      items: posts.map(({ slug, meta }) => ({
        title: meta.title, href: `/blog/${slug}`, date: meta.date, language: null,
      })),
    },
    {
      title: "GitHub", href: github.href, tone: "tone-violet",
      items: repositories.map(({ name, language, pushedAt }) => ({
        title: name, href: `${github.href}/${name}`, date: new Date(pushedAt), language,
      })),
    },
    {
      title: "LinkedIn", href: linkedin.href, tone: "tone-blue",
      items: [...(linkedinPosts ?? []), firstPost]
        .filter((item, i, all) => all.findIndex(other => other.href.split("?")[0] === item.href.split("?")[0]) === i)
        .sort((a, b) => b.date.localeCompare(a.date))
        .map(item => ({ ...item, date: new Date(item.date), language: null })),
    },
  ];

  return (
    <aside aria-labelledby="guncellemeler" className="activity-panel min-w-0 space-y-4 self-start text-sm">
      <h2 id="guncellemeler" className="text-xl font-bold tracking-tight">Güncellemeler</h2>
      {groups.map(({ title, href, tone, items }) => (
        <section key={title} aria-label={title} className={`${tone} overflow-hidden rounded-2xl border border-border bg-surface`}>
          <h3 className="activity-heading">
            <Link href={href} className="activity-source title-link px-5 py-4 text-base font-bold">
              {title}<span className="ml-auto" aria-hidden="true">↗</span>
            </Link>
          </h3>
          <ul className="divide-y divide-border px-5">
            {items.slice(0, 4).map(item => (
              <li key={item.href}>
                <Link className="group block space-y-1 py-4" href={item.href}>
                  <span className="block font-semibold wrap-anywhere group-hover:underline">{item.title}</span>
                  <span className="block text-muted">{item.language && `${item.language} · `}<PostDate date={item.date} /></span>
                </Link>
              </li>
            ))}
          </ul>
          {!items.length && <p className="p-5 text-muted">Henüz kayıt yok.</p>}
        </section>
      ))}
    </aside>
  );
}
