const profileLinks: {
  cvHref?: `/${string}.pdf`;
  emailHref?: `mailto:${string}`;
} = {
  cvHref: "/yusuf-gurkan-cv.pdf",
  emailHref: "mailto:yusufgk898@gmail.com",
};

const githubUsername = "yusufgurkan";

export const site = {
  name: "Yusuf Gürkan",
  url: "https://yusufgurkan.vercel.app",
  description: "Yusuf Gürkan'ın kişisel sitesi: projeler ve blog yazıları.",
  githubUsername,
  profile: {
    introduction: "Bir fikri tasarımdan yayına, yayından bakıma kadar götürmeyi seviyorum.",
    education:
      "Mersin Üniversitesi Bilişim Sistemleri ve Teknolojileri bölümünden 2026'da mezun oldum.",
    experience:
      "Kocaeli Büyükşehir ve Kandıra belediyelerinde staj yaparak web uygulaması geliştirme, ağ yapılandırma ve hata ayıklama deneyimi kazandım.",
    services: [
      {
        title: "Tanıtım ve katalog siteleri",
        description:
          "Küçük işletmeler için mobil uyumlu, hızlı ve arama motorunda bulunabilir web siteleri.",
      },
      {
        title: "Yönetim panelli uygulamalar",
        description:
          "Kayıt tutma, form mesajı takibi ve müşteriyle paylaşılan sayfalar içeren web uygulamaları.",
      },
      {
        title: "Fikirden yayına",
        description: "Tasarım, geliştirme, yayına alma ve sonrasında bakım: süreci baştan sona yürütürüm.",
      },
    ],
  },
  profileLinks,
  nav: [
    { label: "Projeler", href: "/projeler" },
    { label: "Blog", href: "/blog" },
    { label: "Hakkımda", href: "/hakkimda" },
  ],
  social: [
    { label: "GitHub", href: `https://github.com/${githubUsername}` },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/yusuf-gurkan/" },
    { label: "YouTube", href: "https://www.youtube.com/@yusufgrknn" },
  ],
} as const;
