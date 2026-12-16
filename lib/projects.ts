export type ProjectImage = {
  src: `/projeler/${string}.webp`;
  alt: string;
  width: number;
  height: number;
};

export type ProjectTone = "blue" | "peach" | "violet";

export type Project = {
  slug: string;
  name: string;
  description: string;
  category: string;
  sections: { title: string; text: string }[];
  technologies: string;
  url: string;
  image: ProjectImage;
  tone: ProjectTone;
  status?: string;
};

export const dersCinari = {
  slug: "ders-cinari",
  name: "Ders Çınarı",
  category: "Eğitim",
  description: "Öğrenci sınav tarihlerini ve boş saatlerini giriyor. Ders Çınarı haftalık planı hazırlıyor ve o gün çalışılacak konuları gösteriyor.",
  sections: [
  ],
  technologies: "React · Vite · Supabase · Cloudflare Pages",
  url: "https://derscinari.com",
  tone: "blue",
  image: {
    src: "/projeler/kartlar/ders-cinari.webp",
    alt: "Ders Çınarı açılış sayfasında çalışma programı tanıtımı ve başlama düğmeleri",
    width: 1360,
    height: 850,
  },
} satisfies Project;

export const projects: readonly Project[] = [
  dersCinari,
  {
    slug: "gurkan-mobilya",
    name: "Gürkan Mobilya",
    category: "Ürün kataloğu",
    description: "Özel ölçü mobilya yaptırmak isteyenler, tamamlanmış işleri inceleyip doğrudan atölyeye ulaşabiliyor.",
    sections: [
      { title: "Bir gardırop arayan ziyaretçi nereden başlar?", text: "Gürkan Mobilya için hazırladığım katalogda ziyaretçi, mutfak ve gardırop gibi kategoriler arasından seçim yapabiliyor. Böylece aradığı modele ulaşmak için tüm fotoğrafları tek tek gezmesi gerekmiyor." },
      { title: "Fotoğraftan görüşmeye", text: "Beğendiği işi bulan ziyaretçi WhatsApp üzerinden atölyeye yazabiliyor. Ölçüleri ve istediği detayları siteden iletmek isteyenler için bir iletişim formu da ekledim." },
      { title: "Atölye yeni bir işi teslim ettiğinde", text: "Kataloğu güncellemek için işletmeye bir yönetim paneli hazırladım. Ekip yeni projeleri kendisi ekleyebiliyor ve formdan gelen mesajları aynı panelde takip edebiliyor." },
    ],
    technologies: "Next.js · React · Tailwind CSS · Supabase",
    url: "https://gurkan-mobilya.vercel.app",
    tone: "peach",
    image: {
      src: "/projeler/kartlar/gurkan-mobilya.webp",
      alt: "Gürkan Mobilya açılış sayfasında koyu fonda beyaz gardırop",
      width: 1360,
      height: 850,
    },
  },
  {
    slug: "zirve-sanayi",
    name: "Zirve Sanayi",
    category: "Servis yönetimi",
    description: "Usta plakayla aracın geçmişini buluyor, yapılan işleri kaydediyor ve bir sonraki bakım bilgisini araç sahibiyle paylaşıyor.",
    sections: [
      { title: "Bu araç son gelişinde ne yaptırmıştı?", text: "Zirve Sanayi’de servis kaydını plaka üzerinden başlattım. Usta aracı bulduğunda, önceki ziyaretlerde hangi işlemlerin yapıldığını görebiliyor. Böylece yeni kaydı açarken eski bakım bilgileri de elinin altında." },
      { title: "Yapılan iş ve bekleyen iş", text: "Örneğin yağ değişmiş ama arka balataların değişimi ertelenmiş olabilir. Yağ değişimini tamamlanan işlere, balatalarla ilgili bulguyu ise takip listesine ayırdım. Araç tekrar geldiğinde usta hangi konunun açık kaldığını görebiliyor." },
      { title: "Araç sahibi ne görüyor?", text: "Servis bir sonraki bakım için tarih veya kilometre hedefi belirleyebiliyor. Araç sahibi, kendisine gönderilen bağlantıyı açarak bakım geçmişini ve sıradaki bakım bilgisini görebiliyor." },
    ],
    technologies: "React · Vite · Supabase",
    url: "https://zirvesanayi.vercel.app",
    tone: "violet",
    image: {
      src: "/projeler/kartlar/zirve-sanayi.webp",
      alt: "Zirve Sanayi açılış sayfasında servis geçmişi tanıtımı ve üç boyutlu araç modeli",
      width: 1360,
      height: 850,
    },
    status: "Geliştirme aşamasında",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export type ProjectLink = { label: string; href: string };

export type LinkedProject = {
  name: string;
  description: string;
  technologies: string;
  links: readonly ProjectLink[];
};

export type ProjectGroup = {
  title: string;
  projects: readonly LinkedProject[];
};

const github = (repo: string): ProjectLink => ({
  label: "GitHub",
  href: `https://github.com/yusufgurkan/${repo}`,
});

export const projectGroups: readonly ProjectGroup[] = [
  {
    title: "Mobil uygulamalar",
    projects: [
      {
        name: "Ders Çınarı Mobil",
        description: "Ders Çınarı’nın React Native ile geliştirilen mobil uygulaması. Kaynak kodu gizli.",
        technologies: "Expo · React Native · TypeScript · Supabase",
        links: [],
      },
      {
        name: "English Reader",
        description: "İngilizce kitap okuyarak kelime öğrenme uygulaması: reklamsız ve internetsiz çalışmayı hedefleyen Expo / React Native projesi (geliştiriliyor).",
        technologies: "Expo · React Native · TypeScript",
        links: [github("english-reader")],
      },
    ],
  },
  {
    title: "Okul projeleri",
    projects: [
      {
        name: "Orman yangını tespiti",
        description: "CNN ile orman yangını tespiti: TensorFlow/Keras modeli ve Flask web arayüzü (Sinir Ağları final projesi).",
        technologies: "Python · TensorFlow · Keras · Flask",
        links: [github("wildfireDetection")],
      },
      {
        name: "Psikiyatri acil servisi simülasyonu",
        description: "Psikiyatri acil servisi için karar destek sistemi ve kesikli olay simülasyonu: triyaj, kapasite planlama ve bekleme süresi analizi (takım projesi).",
        technologies: "Next.js · FastAPI · SimPy · Python",
        links: [github("psikiyatri-sim")],
      },
      {
        name: "NetScan",
        description: "Yerel ağ cihazlarını keşfeden, açık portları tarayan ve risk analizi yapan güvenlik denetim paneli (Bilgisayar Ağ Güvenliği final projesi).",
        technologies: "Python · Streamlit · Scapy",
        links: [github("NetScan")],
      },
      {
        name: "FuzzyBrake-F1",
        description: "STA (Smart Traction Assistant): Formula 1 için bulanık mantık tabanlı çekiş ve fren destek sistemi.",
        technologies: "Python · Streamlit · scikit-fuzzy",
        links: [github("FuzzyBrake-F1")],
      },
    ],
  },
  {
    title: "Öğrenme sürecinden",
    projects: [
      {
        name: "CS:GO tanıtım sitesi",
        description: "HTML, CSS ve JavaScript ile hazırlanan web dersi final ödevi (Aralık 2022).",
        technologies: "HTML · CSS · JavaScript",
        links: [github("GameIntroduction")],
      },
      {
        name: "Canlı saat ve karşılama ekranı",
        description: "Kodluyoruz Frontend Web Development Patikası JavaScript 1. ödevi.",
        technologies: "JavaScript",
        links: [github("javascript-saat-odevi")],
      },
    ],
  },
];
