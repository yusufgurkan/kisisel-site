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
    technologies: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Python",
      "PostgreSQL",
      "Supabase",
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
  ],
} as const;
