@AGENTS.md

# kisisel-site

Yusuf Gürkan'ın kişisel portfolyo + blog sitesi. Türkçe öncelikli (İngilizce ileride `/en` altında), tamamen statik, Vercel'de yayınlanacak (`yusufgurkan.vercel.app`, ileride `yusufgurkan.com`). Yol haritası ve kararlar: `PLAN.md`.

## Çalışma şekli (en önemli kural)
Yusuf bu projeyi yaparken öğreniyor.
- **Kod'u Yusuf yazar, Claude akıl hocasıdır (2026-12-04).** Claude kodu kendisi yazmaz: mantığı anlatır, Yusuf yazar. Hata varsa Claude düzeltir. Yusuf zorlanırsa Claude kod gösterip örnekle öğretir. Yusuf "sen yap" diye açıkça pasladığında Claude yazar (yoksa her şey karışıyor).
- **Tasarım değişikliği kuralı:** Yeni tasarım yapılırken mevcut koda `!important` ya da üstüne ekleme yapılmaz. Mevcut token'lar ve sınıflar yerinde değiştirilir, eski kod silinir. Kod çöplüğüne dönmeyecek. (Geçen sefer sadece CSS ayrışımı çok yordu.)
- Her blokta sırayla anlat: ne yapacağız, neden (kısa gerekçe), nasıl doğrulayacağız. Bloklar arası onay şart.
- Terminal komutlarını (`npm install`, `git`, `wrangler` vb.) Yusuf çalıştırır. Komutu ver, açıkla, çıktısını iste.
- Yeni bağımlılık eklemeden önce sor ve nedenini yaz.
- **İstisna:** `PLAN.md` ve `CLAUDE.md`'yi Claude kendisi güncel tutar (tamamlanan adımlar, yeni riskler, doğrulanan kurallar). Ne değiştiğini Yusuf'a söylemesi yeterli.
- Dosya konumlarını anlatırken klasör ağacı çiz. Yazıyla tarif etmek yanlış anlaşılabiliyor.
- Commit bir adımın tüm parçaları bitince atılır.
- Blog yazılarının ve vaka çalışmasının metnini yazma ya da yeniden yazma, yazarları Yusuf. İstenirse yazım hatası öner.
- Cevaplar Türkçe olsun, teknik terimler İngilizce kalabilir. Direkt ol, gereksiz giriş yapma.

## Stack
- Next.js 16 (App Router, Turbopack) · React 19 · TypeScript (strict)
- Tailwind CSS v4: `next.config.ts` içinde `@tailwindcss/turbopack` loader'ı ile yükleniyor, PostCSS config yok. Yanında `@tailwindcss/typography`.
- MDX: `@next/mdx` + `remark-frontmatter` · Frontmatter: `gray-matter` + `zod` · Kod renklendirme: `rehype-pretty-code`
- Dark mode: `next-themes`
- Teknoloji logoları: `simple-icons` (marka SVG yolları ve renkleri, `lib/technologies.ts`)
- Hosting: Vercel Hobby, GitHub entegrasyonu (static export, çıktı: `out/`). Cloudflare Pages denendi ama `*.pages.dev` Türkiye'de engelli (PLAN.md R9). Kod platformdan bağımsız kalsın, Vercel'e özel özellik kullanma.
- Ders Çınarı Next.js değil, Vite + React (Cloudflare Pages'te, kendi domain'iyle). İki projeyi karıştırma.
- Cache Components ve React Compiler bilinçli olarak **kapalı**.
- Listede olup henüz kurulmamış paketler, ilgili adıma gelince kurulur.

## Doküman
- Next.js API'leri için tahmin etme, kurulu sürümün dokümanına bak: `node_modules/next/dist/docs/` (bkz. AGENTS.md).
- Diğer kütüphaneler için Context7 MCP'yi (kuruluysa) ya da resmi dokümanı kullan.

## Komutlar
- `npm run dev`: geliştirme sunucusu (http://localhost:3000)
- `npm run build`: statik çıktıyı `out/` klasörüne üretir
- `npm run lint`: Next 16'da `next build` lint çalıştırmıyor, commit öncesi bunu ayrıca çalıştır.

## Statik export kuralları (`output: 'export'`)
- Şunlar **kullanılamaz:** `cookies()`, `headers()`, `proxy` (eski adıyla middleware), ISR, Server Actions, Draft Mode, intercepting routes, `next.config`'deki `rewrites` / `redirects` / `headers`, varsayılan image loader (bu yüzden `images.unoptimized: true`).
- Dinamik route'larda `generateStaticParams` zorunlu. `dynamicParams` açık olamaz.
- Route handler'lar sadece `GET` olabilir ve `export const dynamic = 'force-static'` içermeli.
- ⚠️ `opengraph-image.tsx` uzantısız dosya üretiyor ve Vercel bunu `application/octet-stream` olarak sunuyor (ölçüldü). Blok 4'ten itibaren OG görselleri `og.png/route.tsx` ile üretilir (bkz. PLAN.md R8). `.html`'li adresler Vercel'de 404 döner, link verirken hep uzantısız adres kullan.
- `opengraph-image.tsx` da bir route handler sayılır, `export const dynamic = 'force-static'` şart (doğrulandı). `sitemap.ts` ve `robots.ts` için Blok 4'te kontrol edilecek.
- Dinamik segmentteki (`[slug]`) `opengraph-image.tsx`, aynı klasördeki `page.tsx`'in `generateStaticParams`'ını kullanamıyor, kendi fonksiyonu olmalı (doğrulandı). İkisi de slug listesini aynı yerden almalı (`lib/content.ts`).
- OG görsellerinde Satori CSS değişkenlerini okuyamadığı için hex renk kullanmak, "ham renk yok" kuralının tek istisnası. Bu renkler `lib/og.tsx`'te toplanır. İkinci istisna: teknoloji logolarının marka renkleri, `lib/technologies.ts`'te toplanır. Siyah logolar (Next.js, Vercel, GitHub) hex yerine `currentColor` kullanır.

## Klasör yapısı
- `app/`: rotalar
- `components/layout`, `components/ui`, `components/mdx`
- `content/blog/*.mdx`, `content/projects/*.mdx`
- `components/home`: ana sayfa bölümleri (hizmetler, yetenekler)
- `lib/`: `site.ts`, `content.ts`, `seo.ts`, `og.tsx`, `technologies.ts`
- `public/`
- Site URL'si, isim ve sosyal linkler **sadece** `lib/site.ts`'de durur.

## İçerik kuralları
- Frontmatter, `lib/content.ts`'deki zod şemasına uymalı. Uymazsa build kırılmalı.
- Slug = dosya adı, sadece `[a-z0-9-]` karakterleri (Türkçe karakter yok). Etiketler için de aynı kural geçerli.
- `description` en fazla 160 karakter. Her görselde anlamlı bir `alt` olmalı.
- Yazı başlığı frontmatter'dan `h1` olarak gelir. MDX gövdesinde `##` ile başlayın.
- `Callout` isteğe bağlı `title` alır. `Figure` için `src`, `alt`, `width` ve `height` verin. Bileşenin içindeki metin görsel açıklaması olarak görünür.
- Kod bloklarında `ts` gibi dil etiketi kullanın. `rehype-pretty-code` ve Shiki, açık ve koyu tema renklerini build sırasında üretir.
- Tarihleri `Intl.DateTimeFormat('tr-TR')` ile göster.
- Türkçe metni küçük harfe çevirirken `toLocaleLowerCase('tr')` kullan (I/ı tuzağı). Slug ve etiketler otomatik üretilmez, baştan ASCII yazılır.

## Stil
- Ham renk kullanma (hex kodu ya da `text-green-700` gibi sınıflar). Sadece `app/globals.css`'deki token'lar.
- Palet sıcak: açık tema krem + sarı, koyu tema lacivert + amber, varsayılan tema açık. Sarı yalnızca zeminde kullanılır, metin vurgusu için `text-accent-text` (sarı metin krem üstünde AA geçmez).
- Fontlarda `latin-ext` subset'i şart (ş, ğ, İ, ı).
- UI metinleri Türkçe. Kod (değişken, bileşen, dosya adları) İngilizce.
- `"use client"` sadece gerektiğinde ve gerekçesiyle.
- Kendi küçük bileşen setimizi kullanıyoruz, UI kit kurulmaz.

## Erişilebilirlik ve SEO
- Semantik HTML, görünür focus, WCAG AA kontrast, her sayfada tek `h1`.
- Her sayfanın kendine ait title, description ve canonical'ı olmalı.

## Git
- Commit mesajları **İngilizce**, Conventional Commits formatında, emir kipinde ve kısa yazılır: `feat: add blog list page`, `fix: ...`, `docs: ...`, `chore: ...`. Yusuf İngilizcesini geliştiriyor; mesajı önerirken Türkçe anlamını da yaz.
- Proje dokümanları (CLAUDE.md, PLAN.md) ve açıklamalar Türkçe.
- `.env` dosyaları ve secret'lar commit edilmez. Repo public.

## Kurulu Claude eklentileri (kullanıcı seviyesinde, her projede aktif)
- **superpowers**: yeni özellikte `brainstorming` → `writing-plans` → test odaklı geliştirme; hata ayıklamada `systematic-debugging`; bitirmeden önce `verification-before-completion`.
- **claude-mem**: oturumlar arası hafıza. Önceki işi sormadan önce `mem-search` ile ara.
- **claude-code-setup**: `claude-automation-recommender` bu projeye hook/skill/MCP önerir. Sadece Yusuf isteyince çalıştır.
- **frontend-design**: yeni UI ya da görsel yön işlerinde kullan.

**Çakışma kuralı:** Yukarıdaki "Çalışma şekli" bu eklentilerin varsayılanlarından önce gelir.
- superpowers plan/test akışını kullan ama kodu Yusuf yazar. Claude planı ve testi anlatır, Yusuf uygular.
- frontend-design için de "Tasarım değişikliği kuralı" geçerli: `!important` yok, token'lar yerinde değişir, eski kod silinir.
- Commit ve push kendiliğinden yapılmaz (superpowers'ın branch/commit adımları dahil). Bir adımın tüm parçaları bitince Yusuf'a sor.
