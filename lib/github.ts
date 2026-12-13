import { z } from "zod";
import { site } from "@/lib/site";

const RepositorySchema = z.array(z.object({
  name: z.string().regex(/^[a-z0-9_.-]+$/i),
  language: z.string().nullable(),
  pushed_at: z.iso.datetime().nullable(),
  archived: z.boolean(),
  disabled: z.boolean(),
  fork: z.boolean(),
}));

const repositorySnapshot = [
  { name: "kisisel-site", language: "TypeScript", pushedAt: "2026-12-13T15:48:40Z" },
  { name: "yusufgurkan", language: null, pushedAt: "2026-10-25T12:17:56Z" },
  { name: "portfolio", language: null, pushedAt: "2026-10-25T12:17:54Z" },
  { name: "english-reader", language: "TypeScript", pushedAt: "2026-10-24T21:53:20Z" },

];

export async function getRecentRepositories() {
  const endpoint = new URL(`https://api.github.com/users/${site.githubUsername}/repos`);
  endpoint.search = "type=owner&sort=pushed&direction=desc&per_page=30";

  try {
    const response = await fetch(endpoint, {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) return repositorySnapshot;

    const result = RepositorySchema.safeParse(await response.json());
    if (!result.success) return repositorySnapshot;

    return result.data
      .filter((repo) => !repo.fork && !repo.archived && !repo.disabled)
      .flatMap(({ name, language, pushed_at }) =>
        pushed_at ? [{ name, language, pushedAt: pushed_at }] : [],
      )
      .slice(0, 4);
  } catch {
    return repositorySnapshot;
  }
}
