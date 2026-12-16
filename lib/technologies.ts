import {
  siCloudflarepages,
  siExpo,
  siGit,
  siGithub,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siScikitlearn,
  siStreamlit,
  siSupabase,
  siTailwindcss,
  siTensorflow,
  siTypescript,
  siVercel,
  siVite,
} from "simple-icons";

// Marka renkleri ham hex: "ham renk yok" kuralının ikinci istisnası (bkz. lib/og.tsx).
// Siyah logolar (Next.js, Vercel, GitHub) koyu temada görünmez, bu yüzden hex yok: metin rengini alırlar.
export type Technology = {
  name: string;
  path?: string;
  hex?: string;
};

function plain(name: string): Technology {
  return { name };
}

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
      brand(siVite),
      brand(siTypescript),
      brand(siJavascript),
      brand(siTailwindcss),
    ],
  },
  {
    title: "Mobil",
    items: [{ ...brand(siReact), name: "React Native" }, adaptive(siExpo)],
  },
  {
    title: "Python ve yapay zekâ",
    items: [brand(siPython), brand(siTensorflow), brand(siScikitlearn), brand(siStreamlit)],
  },
  {
    title: "Arka uç ve veri",
    items: [brand(siSupabase), brand(siPostgresql)],
  },
  {
    title: "Yayın ve araçlar",
    items: [
      brand(siNodedotjs),
      adaptive(siVercel),
      brand(siCloudflarepages),
      brand(siGit),
      adaptive(siGithub),
    ],
  },
  {
    title: "Yaklaşım",
    items: [plain("PWA"), plain("Erişilebilirlik"), plain("SEO"), plain("Responsive tasarım")],
  },
] as const;
