import {
  siCloudflarepages,
  siGit,
  siGithub,
  siJavascript,
  siNextdotjs,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons";

// Marka renkleri ham hex: "ham renk yok" kuralının ikinci istisnası (bkz. lib/og.tsx).
// Siyah logolar (Next.js, Vercel, GitHub) koyu temada görünmez, bu yüzden hex yok: metin rengini alırlar.
export type Technology = {
  name: string;
  path: string;
  hex?: string;
};

function brand({ title, path, hex }: { title: string; path: string; hex: string }): Technology {
  return { name: title, path, hex };
}

function adaptive({ title, path }: { title: string; path: string }): Technology {
  return { name: title, path };
}

export const skillGroups = [
  {
    title: "Arayüz",
    items: [
      brand(siReact),
      adaptive(siNextdotjs),
      brand(siTypescript),
      brand(siJavascript),
      brand(siTailwindcss),
    ],
  },
  {
    title: "Arka uç ve veri",
    items: [brand(siSupabase), brand(siPostgresql), brand(siPython)],
  },
  {
    title: "Yayın ve araçlar",
    items: [adaptive(siVercel), brand(siCloudflarepages), brand(siGit), adaptive(siGithub)],
  },
] as const;
