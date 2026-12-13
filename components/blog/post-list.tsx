import Image from "next/image";
import Link from "next/link";
import { getListedPosts, type Post } from "@/lib/content";
import { PostDate } from "./post-date";

export function Art({ post }: { post: Post }) {
  const data = post.source === "sanity" ? post.content : null;
  if (data?.cover) return <Image src={data.cover.src + "?w=960&auto=format"} width={960} height={480} className="aspect-2/1 w-full object-cover" alt={data.cover.alt} />;
  const plan = data?.project === "ders-cinari";
  const service = data?.project === "zirve-sanayi";
  return (
    <svg viewBox="0 0 480 240" className="w-full" aria-hidden="true" fill="none" stroke="#202335" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <rect width="480" height="240" fill={plan ? "#bce1d7" : service ? "#cec4f8" : "#ffda6a"} stroke="none" />
      <circle cx="240" cy="120" r="105" stroke="#fff" opacity=".45" strokeWidth="1.5" />
      <ellipse cx="240" cy="202" rx="136" ry="9" fill="#202335" opacity=".14" stroke="none" />
      <path d="M79 67h26m-13-13v26m286 78h20m-10-10v20M75 155l6 6 12-17" />
      <g transform="rotate(-5 240 120)">
        <rect x="144" y="49" width="202" height="147" rx="12" fill="#202335" />
        <rect x="136" y="41" width="202" height="147" rx="12" fill="#fffaf0" />
        <path d="M136 74h202" />
        {[155,169,183].map(x => <circle key={x} cx={x} cy="58" r="3" fill="#202335" />)}
        {plan ? Array.from({length:15},(_,i) => <rect key={i} x={156+i%5*34} y={89+Math.floor(i/5)*29} width="26" height="21" rx="4" strokeWidth="2" fill={["#ffcf41","#fffaf0","#78b6a4","#fffaf0"][i%4]} />) :
        service ? <g><path fill="#b2a2f0" d="M166 146v-23l24-5 21-26h44l23 26 23 5v23z"/><path d="M190 118h88m-46-26v26"/><circle cx="194" cy="147" r="14" fill="#fff"/><circle cx="272" cy="147" r="14" fill="#fff"/></g> :
        <g><path strokeWidth="8" d="m205 109-24 20 24 20m56-40 24 20-24 20m-19-51-18 61"/><path fill="#ff956f" d="m295 54 85-27-34 80-10-34z"/><path d="m336 73 44-46"/></g>}
      </g>
      <circle cx="332" cy="164" r="30" fill={plan ? "#ffcf41" : "#99d7ba"} />
      <path d="m319 163 9 10 18-21" strokeWidth="6" />
    </svg>
  );
}

export function Info({ post }: { post: Post }) {
  const data = post.source === "sanity" ? post.content : null;
  const words = data?.body.map(b => b._type === "block" ? (b.children as { text?: string }[]).map(s => s.text).join("") : b._type === "callout" ? b.text : "").join(" ").trim().split(/\s+/).length;
  return <span className="flex flex-wrap items-center gap-x-3 text-sm text-muted">
    <span className="font-semibold text-accent-text">{data?.category || (post.meta.previewOnly ? "Örnek" : "Blog")}</span>
    <PostDate date={post.meta.date} />
    {words && <span>{Math.ceil(words / 200)} dk okuma</span>}
  </span>;
}

export async function PostList({ featured = false, limit, exclude }: { featured?: boolean; limit?: number; exclude?: string }) {
  const posts = (await getListedPosts()).filter(p => p.slug !== exclude).slice(0, limit);
  if (!posts.length) return <p className="text-muted">Yeni yazılar yakında.</p>;
  return (
    <div className={featured ? "grid gap-6 sm:grid-cols-2" : "grid gap-4"}>
      {posts.map((post, index) => {
        const main = featured && index === 0;
        return (
          <Link key={post.slug} href={`/blog/${post.slug}`} className={`group overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-md ${main ? "sm:col-span-2 md:grid md:grid-cols-2" : featured ? "" : "flex items-center"}`}>
            <div className={`grid place-items-center overflow-hidden ${featured ? "" : "w-1/4 shrink-0 self-stretch"}`}>
              <div className="grid h-full w-full place-items-center motion-safe:transition-transform motion-safe:group-hover:scale-105 [&_svg]:h-full [&_svg]:bg-[var(--art)] [&_img]:h-full" style={{ "--art": post.source === "sanity" && post.content.project === "ders-cinari" ? "#bce1d7" : post.source === "sanity" && post.content.project === "zirve-sanayi" ? "#cec4f8" : "#ffda6a" } as React.CSSProperties}>
                <Art post={post} />
              </div>
            </div>
            <div className={featured ? "space-y-3 p-6" : "space-y-1 p-3 sm:p-4"}>
              <Info post={post} />
              <h3 className={`font-bold tracking-tight group-hover:underline ${main ? "text-3xl" : featured ? "text-xl" : "text-base"}`}>{post.meta.title}</h3>
              {featured && <p className="leading-relaxed text-muted">{post.meta.description}</p>}
              {main && <span className="block pt-2 font-semibold">Yazıyı oku ↗</span>}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
