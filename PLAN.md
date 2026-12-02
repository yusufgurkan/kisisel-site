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
| Hosting          | Vercel Hobby (Git entegrasyonu)           | Önce Cloudflare Pages seçildi ve deploy başarılı oldu, ama ölçümde `*.pages.dev` Türkiye'de erişilemedi (kaçak yayın engeli, bkz. R9). Kendi domain (~550 TL/yıl) şu an bütçeye uygun değil. `*.vercel.app` erişilebilir, ücretsiz, ticari olmayan kişisel site Hobby'ye uygun, Next.js'in kendi platformu. Çıktı static export olduğu için ileride her yere taşınabilir. |
| Analitik         | Cloudflare Web Analytics                  | Ücretsiz ve çerezsiz, KVKK çerez banner'ı gerekmiyor.                                                                                                                  |
| Yorum / form     | Yok                                       | Spam, moderasyon ve KVKK yükü. Yerine e-posta ve LinkedIn.                                                                                                             |
| Alan adı         | Şimdilik `yusufgurkan.vercel.app`, ileride `yusufgurkan.com` (blog `/blog` altında, alt alan adı değil) | Maliyet (~550 TL/yıl, gelir yokken alınmadı). URL sadece `lib/site.ts`'de durduğu için taşımak kolay. |

## Kaldığımız yer (2026-12-03)

**Biten:** Faz 0 ve Faz 1 / Blok 1 (temel ve tasarım): renk token'ları, fontlar, `next-themes` ile dark mode, `Container`, `Header`, `Footer`, `ThemeToggle`, `Card`, ana sayfa. Next.js 16.5.0'a yükseltildi (güvenlik).

**Sıradaki: Blok 2, Blog altyapısı.** Adımlar:
1. `npm install gray-matter zod` (Yusuf çalıştırır), `lib/content.ts` + zod şeması
2. `/blog` liste sayfası (Header'daki "Blog" linki şu an 404, burada çözülür)
3. `/blog/[slug]`'ı şemaya bağla (başlık, tarih, açıklama frontmatter'dan)
4. `mdx-components.tsx` + `prose` (typography) stilleri
5. `rehype-pretty-code` ile kod renklendirme (yeni bağımlılık)
6. `Callout` ve `Figure` bileşenleri

**Bekleyen küçük işler:**
- E-posta adresi Footer'a (`lib/site.ts` → `social`) eklenecek, adres kararı Yusuf'ta
- Ana sayfa giriş metni LinkedIn'den alındı, Yusuf kendi cümleleriyle düzenleyecek
- `npm audit`: dev bağımlılıklarında (`cross-spawn`, `minimatch`) açık var, siteyi etkilemiyor, ayrı adımda bakılacak
- `metadataBase` uyarısı Blok 4'te (SEO) çözülecek

## Faz 0: Hazırlık ve risk testi (1-2 blok)

- [x] 1. Next.js kurulumu (16.4.3, Cache Components kapalı, AGENTS.md)
- [x] 2. Dosya turu + CLAUDE.md / PLAN.md
- [x] 3. GitHub repo (public) + ilk push
- [x] 4. `output: 'export'` + ilk `npm run build` → `out/`
- [x] 5. Tek bir MDX sayfası (`@next/mdx`)
- [x] 6. OG image + Türkçe glif testi ("Çınar Şükrü Ğİı"). Varsayılan font Geist Türkçe harfleri içeriyor ama sadece Regular. R1 kapandı.
- [x] 7. Vercel'e ilk deploy (`yusufgurkan.vercel.app`) + R8 ölçümü + push ile otomatik deploy doğrulandı. (Cloudflare Pages'e deploy başarılıydı ama pages.dev TR'de engelli, bkz. R9.)

## Faz 1: MVP (≈ 5 kod bloğu + paralel içerik, 4-6 hafta sonu)

- [x] **Blok 1: Temel ve tasarım** (tasarıma 1 blok ayrıldı): renk token'ları (light/dark), fontlar (`latin-ext`), `lang="tr"`, `next-themes`, Header / Footer / Container, ana sayfa iskeleti
  - [x] Renk token'ları (light/dark), fontlar (`latin-ext`), `lang="tr"`
  - [x] `next-themes` + `ThemeProvider`, dark mode `.dark` sınıfına bağlı (Next 16.5.0'a yükseltildi: 16.4.x güvenlik açığı)
  - [x] `Container`, `ThemeToggle`, `Header` + `lib/site.ts`
  - [x] `Footer` (GitHub, LinkedIn; e-posta sonra eklenecek)
  - [x] Ana sayfa iskeleti (`Card` bileşeni, Ders Çınarı kartı; giriş metni LinkedIn'den, Yusuf sonra kendi cümleleriyle düzenleyecek)
  - Not: Header'daki "Blog" linki `/blog` listesi (Blok 2) gelene kadar 404 verir.
  - Not: `npm audit` dev bağımlılıklarında (`cross-spawn`, `minimatch`) açık gösteriyor, siteye giden çıktıyı etkilemiyor. Ayrı adımda bakılacak.
- [ ] **Blok 2: Blog altyapısı:** `lib/content.ts` + zod, `mdx-components.tsx`, Callout, Figure, kod renklendirme, `/blog` ve `/blog/[slug]`
- [ ] **Blok 3: Sayfalar:** `/projeler`, `/projeler/ders-cinari`, `/hakkimda` (+ CV PDF + `#iletisim`), 404
- [ ] **Blok 4: SEO:** metadata, canonical, `sitemap.ts`, `robots.ts`, JSON-LD (Person, BlogPosting), OG şablonu (kök / blog / proje, **`og.png` route handler ile, R8**), analitik (Vercel'de gizlilik dostu seçenek seçilecek)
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
| R2  | Domain sonradan alınırsa paylaşılmış vercel.app linkleri eskir                  | Domain bütçe uygun olunca alınır. Ortak alt alan adları (pages.dev, vercel.app...) başkalarının kötüye kullanımı yüzünden her an engellenebilir. Kalıcı çözüm kendi domain. |
| R3  | Okur kitlesi işverenler ve geliştiriciler, YKS öğrencileri değil                            | Ders Çınarı'na beklenen kazanç kullanıcı trafiği değil güven ve backlink. Linklere UTM eklenir. |
| R4  | İçerik darboğazı: blog boş kalabilir                                                        | İçerik kodla paralel ilerler, yayın kuralı geçerli.                                             |
| R5  | Tasarımda kaybolmak                                                                         | Tasarıma 1 blok ayrıldı, her şey token'larla yönetiliyor.                                       |
| R6  | Türkçe karakter hataları                                                                    | `latin-ext` subset'i, OG glif testi, ASCII slug regex'i, `tr-TR` locale.                        |
| R7  | Kişisel verinin ifşası                                                                      | CV'nin web sürümünde telefon ve adres yok.                                                      |
| R9  | **Ölçüldü (2026-11-16):** Yusuf'un ağından `*.pages.dev` adreslerine (Ders Çınarı'nınki dahil) TCP/curl ile ulaşılamıyor, tarayıcı (muhtemelen HTTP/3) açabiliyor. `derscinari.com` sorunsuz. pages.dev linki paylaşılırsa bazı ziyaretçiler siteyi açamayabilir. Aynı ağdan `*.vercel.app`, `*.github.io`, `*.netlify.app` ve `derscinari.com` erişilebilir. | Hosting Vercel'e alındı. vercel.app de engellenirse: domain ya da netlify/github.io. |
| R8  | **Ölçüldü (2026-11-16), sorun gerçek:** Vercel uzantısız `opengraph-image` dosyalarını `Content-Type: application/octet-stream` ile sunuyor. LinkedIn/Facebook görseli reddedebilir. | **Karar:** Blok 4'te `opengraph-image.tsx` yerine `og.png/route.tsx` route handler'ları (çıktı `out/og.png`, uzantılı, her sunucuda doğru tür). `og:image` `generateMetadata` ile elle yazılır. `vercel.json` ile çözülmedi çünkü platforma bağlı kalırdı. |
