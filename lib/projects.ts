export type ProjectImage = {
  src: `/projeler/${string}.webp`;
  alt: string;
  width: number;
  height: number;
};

export type ProjectTone = "blue" | "peach" | "violet";

type Project = {
  slug: string;
  name: string;
  description: string;
  overview?: string;
  technologies: string;
  url: string;
  image: ProjectImage;
  tone: ProjectTone;
  status?: string;
};

export const dersCinari = {
  slug: "ders-cinari",
  name: "Ders Çınarı",
  description:
    "Öğrencinin sınav tarihlerine ve müsait günlerine göre genetik algoritmayla haftalık çalışma planı çıkaran, gerçek kullanıcılara açık bir web uygulaması.",
  technologies: "React · Vite · Supabase · Cloudflare Pages",
  url: "https://derscinari.com",
  tone: "blue",
  image: {
    src: "/projeler/kartlar/ders-cinari.webp",
    alt: "Ders Çınarı açılış sayfasında çalışma programı tanıtımı ve başlama düğmeleri",
    width: 1440,
    height: 900,
  },
} satisfies Project;

export const projects: readonly Project[] = [
  dersCinari,
  {
    slug: "gurkan-mobilya",
    name: "Gürkan Mobilya",
    description:
      "Özel ölçü mutfak, gardırop ve mobilya projelerini sergileyen bir web kataloğu.",
    overview:
      "Ziyaretçiler kataloğu kategoriye göre filtreleyip proje fotoğraflarını inceleyebiliyor ve iletişim formu ya da WhatsApp üzerinden firmaya ulaşabiliyor. Firma, yönetim panelinden kataloğa yeni projeler ekleyip form mesajlarını takip edebiliyor.",
    technologies: "Next.js · React · Tailwind CSS · Supabase",
    url: "https://gurkan-mobilya.vercel.app",
    tone: "peach",
    image: {
      src: "/projeler/kartlar/gurkan-mobilya.webp",
      alt: "Gürkan Mobilya açılış sayfasında koyu fonda beyaz gardırop",
      width: 1440,
      height: 900,
    },
  },
  {
    slug: "zirve-sanayi",
    name: "Zırve Sanayi",
    description:
      "Oto servisleri için araç geçmişini ve bakım kayıtlarını bir araya getiren web uygulaması.",
    overview:
      "Servis, araçta yapılan işlemleri ve bir sonraki bakımın tarih veya kilometre hedefini kaydedebiliyor. Müşteri, servis tarafından paylaşılan bağlantıdan aracının geçmişini ve bakım bilgilerini görebiliyor.",
    technologies: "React · Vite · Supabase",
    url: "https://zirvesanayi.vercel.app",
    tone: "violet",
    image: {
      src: "/projeler/kartlar/zirve-sanayi.webp",
      alt: "Zırve Sanayi açılış sayfasında servis geçmişi tanıtımı ve telefon önizlemesi",
      width: 1440,
      height: 900,
    },
    status: "Geliştirme aşamasında",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
