export type ProjectImage = {
  src: `/projeler/${string}.webp`;
  alt: string;
  width: number;
  height: number;
  fit: "top" | "cover" | "contain";
};

type Project = {
  slug: string;
  name: string;
  description: string;
  overview?: string;
  technologies: string;
  url: string;
  image: ProjectImage;
  status?: string;
};

export const dersCinari = {
  slug: "ders-cinari",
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
    image: {
      src: "/projeler/kartlar/gurkan-mobilya.webp",
      alt: "Gürkan Mobilya kataloğundan mavi dolaplı köşe mutfak",
      width: 720,
      height: 541,
      fit: "cover",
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

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
