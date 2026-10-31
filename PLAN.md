# PLAN

Yaşayan yol haritası. Her adım bitince işaretlenir. Çalışma birimi: 1 blok = 3-4 saat (hafta sonu).

## Hedef

1. Mezuniyet ve iş arama için CV'yi tamamlayan bir vitrin
2. Ders Çınarı'na (derscinari.com) güven ve backlink kazandırmak
3. Medium tarzı, yazması kolay bir blog

## Kararlar (mülakat notu)

| Konu             | Karar                                     | Neden                                                                                                                                                                  |
| ---------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework        | Next.js 16 App Router + TypeScript        | Ders Çınarı'yı Vite + React SPA olarak yaptım, giriş yapan kullanıcılar için SEO önemli değildi. Blogda durum tersi: her yazı build'de hazır HTML olmalı, title/description/OG görseli sayfada bulunmalı. Next'in static export'u, metadata API'si ve `opengraph-image`'ı bunları hazır veriyor, React bilgim aynen geçerli. Astro biraz daha hafif ama static export ile o avantajın çoğu geliyor. |
| Render           | `output: 'export'` (tam statik)           | Sunucu yok: maliyet sıfır, saldırı yüzeyi minimum, Cloudflare'de adaptör gerekmiyor.                                                                                   |
| MDX              | `@next/mdx`                               | `next-mdx-remote` arşivlendi ve CVE-2026-0969 (kritik RCE) çıktı. İçerik yerel olduğu için "remote" derlemeye gerek yok.                                               |
| Frontmatter      | `gray-matter` + `zod`                     | Hatalı içerik (160 karakteri aşan description, Türkçe karakterli slug) build'de yakalanır.                                                                             |
| Kod renklendirme | `rehype-pretty-code` (build-time)         | İstemciye sıfır JS gider.                                                                                                                                              |
| Stil             | Tailwind v4 + typography + CSS token'ları | Tasarım değişince sadece token'lar değişir.                                                                                                                            |
| UI               | Kendi 8-10 küçük bileşenim                | UI kit bu ölçekte bağımlılık ve başka birinin görsel kimliğini getirir. Her satırı açıklayabilirim.                                                                    |
| Cache Components | Kapalı                                    | Sitede dinamik içerik yok, gereksiz karmaşıklık.                                                                                                                       |
| Hosting          | Cloudflare Pages (Git entegrasyonu)       | Statik site için en sade yol, Ders Çınarı'yla aynı platform ve `_headers` deneyimi. Geçici link temiz: `yusufgurkan.pages.dev` (Workers'ta `yusufgurkan.gurkantechnology.workers.dev` olurdu). Cloudflare'in yeni yatırımları Workers'ta, ama statik sitede fark yok ve çıktı (`out/`) taşınabilir. Wrangler gerekmiyor. |
| Analitik         | Cloudflare Web Analytics                  | Ücretsiz ve çerezsiz, KVKK çerez banner'ı gerekmiyor.                                                                                                                  |
| Yorum / form     | Yok                                       | Spam, moderasyon ve KVKK yükü. Yerine e-posta ve LinkedIn.                                                                                                             |
| Alan adı         | Şimdilik `yusufgurkan.pages.dev`, ileride `yusufgurkan.com` (blog `/blog` altında, alt alan adı değil) | Maliyet. URL sadece `lib/site.ts`'de durduğu için taşımak kolay.                                                                                                       |

## Faz 0: Hazırlık ve risk testi (1-2 blok)

- [x] 1. Next.js kurulumu (16.4.3, Cache Components kapalı, AGENTS.md)
- [x] 2. Dosya turu + CLAUDE.md / PLAN.md
- [x] 3. GitHub repo (public) + ilk push
- [x] 4. `output: 'export'` + ilk `npm run build` → `out/`
- [x] 5. Tek bir MDX sayfası (`@next/mdx`)
- [x] 6. OG image + Türkçe glif testi ("Çınar Şükrü Ğİı"). Varsayılan font Geist Türkçe harfleri içeriyor ama sadece Regular. R1 kapandı.
- [ ] 7. Cloudflare Pages'e ilk deploy (`yusufgurkan.pages.dev`) + R8 ölçümü

## Faz 1: MVP (≈ 5 kod bloğu + paralel içerik, 4-6 hafta sonu)

- [ ] **Blok 1: Temel ve tasarım** (tasarıma 1 blok ayrıldı): renk token'ları (light/dark), fontlar (`latin-ext`), `lang="tr"`, `next-themes`, Header / Footer / Container, ana sayfa iskeleti
- [ ] **Blok 2: Blog altyapısı:** `lib/content.ts` + zod, `mdx-components.tsx`, Callout, Figure, kod renklendirme, `/blog` ve `/blog/[slug]`
- [ ] **Blok 3: Sayfalar:** `/projeler`, `/projeler/ders-cinari`, `/hakkimda` (+ CV PDF + `#iletisim`), 404
- [ ] **Blok 4: SEO:** metadata, canonical, `sitemap.ts`, `robots.ts`, JSON-LD (Person, BlogPosting), OG şablonu (kök / blog / proje), analitik
- [ ] **Blok 5: Kontrol ve yayın:** Lighthouse, erişilebilirlik, mobil, LinkedIn OG testi, Search Console
- [ ] **İçerik (kodla paralel, Yusuf yazar):**
  - [ ] Ders Çınarı vaka çalışması
  - [ ] Yazı 1: "Ders Çınarı'nı nasıl yaptım" (genel bakış, mimari, Supabase / RLS)
  - [ ] Yazı 2: "Vercel'den Cloudflare'e neden ve nasıl geçtim"
- **Yayın kuralı:** 2 yazı ve vaka çalışması hazır olmadan site paylaşılmaz.

## Faz 2: Blog deneyimi (≈ 3 blok)

- [ ] Okuma süresi, etiket sayfaları (`/blog/etiket/[tag]`), içindekiler, kod kopyalama butonu
- [ ] RSS (`app/rss.xml/route.ts`, `force-static`)
- [ ] Playwright ile mobil ve dark mode kontrolü
- [ ] Yazı 3: "Bu siteyi nasıl yaptım"

## Faz 3: İleride (ihtiyaca göre)

- Kendi alan adı ve e-posta (Cloudflare Registrar ve Email Routing)
- Diğer projeler
- İngilizce sürüm (`/en`)
- Arama (10+ yazı olunca)
- Bülten, istatistik

## Yayın öncesi kontrol listesi (Blok 5)

- [ ] Her sayfada benzersiz title, 160 karakteri aşmayan description ve canonical
- [ ] `sitemap.xml` ve `robots.txt` erişilebilir, Search Console'a sitemap gönderildi
- [ ] JSON-LD Rich Results Test'ten geçiyor
- [ ] OG görselleri LinkedIn Post Inspector'da doğru görünüyor, Türkçe karakterler bozuk değil
- [ ] Lighthouse mobil: 4 kategoride ≥ 95
- [ ] Klavyeyle tam gezinme, görünür focus, skip link
- [ ] Light ve dark modda AA kontrast (özellikle yeşil linkler)
- [ ] Tüm görsellerde `alt` var, sayfa başına tek `h1`

## Riskler ve karar noktaları

| #   | Risk                                                                                        | Önlem                                                                                           |
| --- | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| R1  | Static export ile OG image ya da Turbopack + MDX plugin'leri beklendiği gibi çalışmayabilir | Faz 0 Adım 5-6'da test. B planı: `@opennextjs/cloudflare`, o da olmazsa Vercel Hobby.           |
| R2  | Domain sonradan alınırsa paylaşılmış pages.dev linkleri için 301 gerekir                  | **Karar noktası:** ilk LinkedIn paylaşımından önce domain almak (~10 $/yıl).                    |
| R3  | Okur kitlesi işverenler ve geliştiriciler, YKS öğrencileri değil                            | Ders Çınarı'na beklenen kazanç kullanıcı trafiği değil güven ve backlink. Linklere UTM eklenir. |
| R4  | İçerik darboğazı: blog boş kalabilir                                                        | İçerik kodla paralel ilerler, yayın kuralı geçerli.                                             |
| R5  | Tasarımda kaybolmak                                                                         | Tasarıma 1 blok ayrıldı, her şey token'larla yönetiliyor.                                       |
| R6  | Türkçe karakter hataları                                                                    | `latin-ext` subset'i, OG glif testi, ASCII slug regex'i, `tr-TR` locale.                        |
| R7  | Kişisel verinin ifşası                                                                      | CV'nin web sürümünde telefon ve adres yok.                                                      |
| R8  | OG görseli `out/opengraph-image` olarak uzantısız üretiliyor, Cloudflare yanlış Content-Type gönderebilir | Adım 7'de `curl -I` ile ölç. Sorun varsa `_headers` dosyası ya da `og.png` route handler. |
