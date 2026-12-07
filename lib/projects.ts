export type ProjectImage = {
  src: `/projeler/${string}.webp`;
  alt: string;
  width: number;
  height: number;
  fit: "top" | "cover" | "contain";
};

type Project = {
  name: string;
  description: string;
  technologies: string;
  url: string;
  image: ProjectImage;
  detailsPath?: string;
  status?: string;
};

export const dersCinari = {
  name: "Ders Çınarı",
  description:
    "Öğrencinin sınav tarihlerine ve müsait günlerine göre genetik algoritmayla haftalık çalışma planı çıkaran, gerçek kullanıcılara açık bir web uygulaması.",
  technologies: "React · Vite · Supabase · Cloudflare Pages",
  url: "https://derscinari.com",
  image: {
    src: "/projeler/kartlar/ders-cinari.webp",
    alt: "Ders Çınarı haftalık çalışma planı ekranı",
    width: 720,
    height: 883,
    fit: "top",
  },
  detailsPath: "/projeler/ders-cinari",
} satisfies Project;

export const projects: readonly Project[] = [
  dersCinari,
  {
    name: "Gürkan Mobilya",
    description:
      "Özel ölçü mutfak, gardırop ve mobilya projelerini sergileyen web kataloğu. Yönetim panelinden projeler ve iletişim formu mesajları yönetiliyor.",
    technologies: "Next.js · React · Tailwind CSS · Supabase",
    url: "https://gurkan-mobilya.vercel.app",
    image: {
      src: "/projeler/kartlar/gurkan-mobilya.webp",
      alt: "Gürkan Mobilya kataloğundan mavi dolaplı köşe mutfak",
      width: 720,
      height: 541,
      fit: "cover",
    },
  },
  {
    name: "Zırve Sanayi",
    description:
      "Oto servislerinin araç geçmişini kaydetmesine, yaklaşan bakımları takip etmesine ve müşterileriyle servis kayıtlarını paylaşmasına yardımcı olan web uygulaması.",
    technologies: "React · Vite · Supabase",
    url: "https://zirvesanayi.vercel.app",
    image: {
      src: "/projeler/kartlar/zirve-sanayi.webp",
      alt: "Zırve Sanayi uygulama simgesi",
      width: 256,
      height: 256,
      fit: "contain",
    },
    status: "Geliştirme aşamasında",
  },
];
