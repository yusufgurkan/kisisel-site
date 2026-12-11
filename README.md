# Yusuf Gürkan · Kişisel Site

Kişisel portfolyo ve blog sitem. Türkçe, İngilizce sürüm ileride `/en` altında gelecek.

**Canlı:** [yusufgurkan.vercel.app](https://yusufgurkan.vercel.app)

## Neler yaptım

- Ana sayfa: giriş metni, hizmetler, yetenekler ve projeler
- Proje vaka çalışmaları ve ekran görüntüleri (`/projeler`)
- MDX ile yazılan blog (`/blog`), kod blokları build sırasında renklendiriliyor
- Özgeçmiş ve iletişim sayfası (`/hakkimda`)
- Açık ve koyu tema, klavye ile gezinme, WCAG AA kontrast
- Her sayfa için ayrı title, description, canonical, Open Graph görseli ve JSON-LD
- `sitemap.xml` ve `robots.txt`
- Blog yazıları ve ana sayfa girişi için Sanity içerik paneli. Yayınlanan içerik sonraki derlemede siteye girer

## Teknoloji

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4 ve Typography
- MDX, frontmatter için `gray-matter` ve `zod`
- Kod renklendirme için `rehype-pretty-code`
- Tema için `next-themes`
- Teknoloji logoları için `simple-icons`
- İçerik paneli: Sanity Studio
- Tam statik çıktı (`output: 'export'`), Vercel'de yayında

## Klasör yapısı

```text
kisisel-site/
├── app/          Sayfalar, OG görselleri, sitemap, robots
├── components/   Ana sayfa, layout, MDX ve UI bileşenleri
├── content/      Blog yazıları ve proje vakaları (MDX)
├── lib/          Site bilgisi, içerik okuma, SEO, teknoloji verisi
├── public/       Görseller
└── studio/       Sanity içerik paneli
```

## Lisans ve telif

Sitedeki tüm içerik (yazılar, proje metinleri, görseller) Yusuf Gürkan'a aittir.
