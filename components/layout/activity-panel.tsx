import Link from "next/link";
import { PostDate } from "@/components/blog/post-date";
import { getListedPosts } from "@/lib/content";
import { getRecentRepositories } from "@/lib/github";
import { site } from "@/lib/site";

const linkedinPosts = [
  {
    title: "Ders Çınarı nasıl ortaya çıktı?",
    href: "https://tr.linkedin.com/posts/yusuf-gurkan_ders%C3%A7%C4%B1nar%C4%B1-edtech-e%C4%9Fitim-activity-7520877467839152128-gjnc",
    date: "2026-10-27",
  },
];

export async function ActivityPanel() {
  const [posts, repositories] = await Promise.all([getListedPosts(), getRecentRepositories()]);
  const [github, linkedin] = site.social;

  return (
    <aside aria-labelledby="guncellemeler" className="activity-panel space-y-5 self-start rounded-xl border border-border bg-surface p-5 text-sm shadow-sm">
      <h2 id="guncellemeler" className="text-lg font-semibold tracking-tight">Güncellemeler</h2>

      <section aria-labelledby="guncel-yazilar" className="tone-peach space-y-2">
        <h3 id="guncel-yazilar" className="activity-source font-semibold">Son yazılar</h3>
        {posts.length ? (
          <ul className="space-y-2.5">
            {posts.slice(0, 3).map(({ slug, meta }) => (
              <li key={slug} className="space-y-0.5">
                <Link href={`/blog/${slug}`} className="title-link">{meta.title}</Link>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <PostDate date={meta.date} />
                  {meta.previewOnly && <span className="text-muted">· Örnek</span>}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted">İlk yazılar yakında.</p>
        )}
      </section>

      <section aria-labelledby="guncel-github" className="tone-violet space-y-2 border-t border-border pt-4">
        <h3 id="guncel-github" className="activity-source font-semibold">
          <a href={github.href} className="title-link">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </h3>
        {repositories.length > 0 && (
          <ul className="space-y-2.5">
            {repositories.map(({ name, language, pushedAt }) => (
              <li key={name} className="space-y-0.5">
                <a href={`${github.href}/${name}`} className="title-link wrap-anywhere">
                  {name}
                </a>
                <div className="text-muted">
                  {language} <span aria-hidden="true">·</span> <PostDate date={new Date(pushedAt)} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="guncel-linkedin" className="tone-blue space-y-2 border-t border-border pt-4">
        <h3 id="guncel-linkedin" className="activity-source font-semibold">
          <a href={linkedin.href} className="title-link">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </h3>
        <ul className="space-y-2.5">
          {linkedinPosts.map(({ title, href, date }) => (
            <li key={href} className="space-y-0.5">
              <a href={href} className="title-link">{title}</a>
              <div><PostDate date={new Date(date)} /></div>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
