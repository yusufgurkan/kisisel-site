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

## Kaldığımız yer (2026-12-09)

**Biten:** Faz 0, Faz 1 / Blok 1 (temel ve tasarım), Blok 2 (blog altyapısı) ve Blok 4'ün SEO altyapısı. Blok 3'te sayfalar, CV, iletişim bağlantıları ve Ders Çınarı vaka metni hazır. Ana sayfa giriş metni bekliyor. Blok 5'in yerel kontrolleri yapıldı, son içerik ve canlı yayın kontrolleri bekliyor.

`/blog` yazıları yeni tarihten eskiye listeliyor. Yazı detayı ve mevcut OG görseli başlıklarını frontmatter'dan alıyor. Yeni MDX dosyalarından yazı ve OG rotaları otomatik üretiliyor. Yazı gövdesinde Typography, açık ve koyu Shiki temaları, `Callout` ve `Figure` var.

`npm run lint` ve `npm run build` geçti. Geçici bir MDX dosyasıyla sıralama, statik sayfa ve OG üretimi, bileşenler, kod renklendirme ve geçersiz özetin build'i durdurması doğrulandı. Chrome'da ana menüden blog listesi ve örnek yazı açıldı.

**Blok 3 devam ediyor.** `/projeler` sayfası, ana menü bağlantısı ve ana sayfadaki “Tüm projeler” bağlantısı hazır. Proje kartlarına alternatif metinli WebP görselleri eklendi. Ders Çınarı için örnek haftalık plan, Gürkan Mobilya için katalog fotoğrafı, Zırve Sanayi için uygulama simgesi kullanıldı. Ana sayfadaki Ders Çınarı kartı da aynı önizlemeyi kullanıyor.

Ders Çınarı kartının başlığı `/projeler/ders-cinari` sayfasını açıyor. Yusuf sayfanın açıldığını yerel önizlemede doğruladı. Vaka metni için `content/projects/ders-cinari.mdx` bağlandı. Geçici bir MDX başlığıyla içerik gösterimi ve yerel HTTP üzerinden bağlantılar doğrulandı.

Ders Çınarı detayına örnek verili haftalık plan ve mobil ders kartları ekranları eklendi. `npm run lint` ve `npm run build` geçti. İki görselin dosyası, boyutları ve alternatif metinleri statik çıktıda doğrulandı. Vaka metni, Yusuf'un anlattığı öğrenci problemini, haftalık plan oluşturma akışını ve genetik algoritma kararını açıklıyor.

Gürkan Mobilya ve Zırve Sanayi kartları kısa proje sayfalarına bağlandı. Üç proje detayı ortak rotadan statik üretiliyor. Açık ve koyu tema renkleri mevcut token'larda güncellendi. Menü, başlık ve işlem bağlantılarındaki tekrar eden sınıflar ortak stillere taşındı.

Masaüstünde gezinme sola taşındı. Ana sayfanın ortasında profil, CV, iletişim ve üç proje var. Güncellemeler paneli geniş ekranda sağda, dar ekranda içeriğin altında. Panel, dizine açık son yazıları MDX'ten, son kod güncellemelerini derleme sırasında GitHub'dan alıyor. GitHub erişilemezse kayıtlı depo listesi gösteriliyor. LinkedIn'de seçilen gönderiler bağlantı olarak ekleniyor.

Renk paleti 2026-12-11'de değişti (aşağıdaki "Tasarım yenileme" bölümüne bak). Projelerin mavi, şeftali ve mor vurguları var. Ana sayfada giriş animasyonu ve yavaş ışık hareketi, proje kartlarında fareyle üzerine gelince geçiş var. İşletim sisteminin hareketi azaltma tercihi animasyonları kapatıyor.

Ana sayfa ve Projeler listesindeki kartlar, üç projenin herkese açık açılış ekranlarını gösteriyor. 1440 × 900 WebP önizlemeler orijinal oranıyla daha küçük boyutta sunuluyor.

Blog ve ana sayfa yerleşimini görmek için üç `previewOnly` MDX örneği eklendi. Örnekler geliştirme sunucusunda görünür. Yayın derlemesi örneklerin sayfalarını ve paylaşım görsellerini üretmez, sitemap'e eklemez.

Blog yazıları ve ana sayfa girişini telefondan düzenlemek için ayrı Sanity Studio eklendi. Mevcut ana sayfa giriş metni panele aktarıldı. Site, yayımlanan içerikleri derleme sırasında okuyup statik HTML üretir. Örnek API yanıtıyla ana sayfa, blog listesi, yazı, paylaşım görseli ve sitemap çıktıları doğrulandı. Gerçek Sanity verisiyle statik derleme geçti. Sanity, yayımlanan içerik değişikliklerinde Vercel'in üretim dalını yeniden dağıtacak şekilde bağlandı. [İçerik paneli](https://yusufgurkan-portfolyo.sanity.studio/)

`/hakkimda` ve özel 404 sayfası eklendi. Hakkımda sayfasında mevcut eğitim, staj ve teknoloji bilgileri kullanıldı. Tek sayfalık kısa CV'nin portfolyo kopyası telefon ve adres alanı çıkarılarak hazırlandı. CV PDF'i ve Yusuf'un verdiği e-posta, Hakkımda sayfasına bağlandı. Footer'daki e-posta bağlantısı da etkin. PDF'deki GitHub ve LinkedIn adresleri doğrulanıp sitedeki güncel profillerle eşitlendi.

**SEO altyapısı hazır.** Sayfa metadata ve canonical adresleri, `sitemap.xml`, `robots.txt`, Person ve BlogPosting JSON-LD ile sayfaya özel `og.png` rotaları eklendi. `metadataBase` site adresine bağlandı. Örnek yazı `noindex`; doğrudan adresinden açılır, ana sayfada, blog listesinde ve sitemap'te görünmez. Ana sayfadaki “Son yazılar” alanı en yeni üç dizine açık yazıyı otomatik gösterir. Cloudflare Web Analytics, yayın ortamında token verilirse etkinleşir.

Ana içeriğe klavyeyle atlama bağlantısı eklendi. Chrome'da proje kartlarının masaüstü ve 400 px mobil yerleşimi, açık ve koyu tema, klavyeyle atlama ve vaka görselleri kontrol edildi. Tasarım token'larındaki metin ve zemin eşleşmeleri en az 4,57:1 kontrast verdi.

Mobil ölçümde Projeler ve Ders Çınarı detayının ilk görselleri sayfanın en büyük görünür öğesiydi. Bu görseller öncelikli yükleniyor. Vaka ekranlarının WebP sürümleri toplam 347 KB yerine 118 KB. Lint ve statik build yeniden geçti. Yerel HTTP kontrolünde görseller, 404 sayfası ve Windows statik önizlemesindeki ön yükleme istekleri doğrulandı.

Geliştirme zincirinde `cross-spawn` 7.1.2, `typescript-eslint` 8.75.0 ve onun `minimatch` sürümü 11.0.11'e güncellendi. Tailwind Typography'nin sabitlediği `postcss-selector-parser` için 6.1.5 override'ı eklendi. Çevrimiçi `npm audit` 1 kritik ve 9 orta seviye kayıttan 0'a indi. Lint, statik build ve örnek yazının keşfedilebilir sayfalardan çıkarıldığına ilişkin çıktı kontrolleri geçti.

Altyapı sürümü Blok 2, 3 ve 4 çalışmalarını kapsıyor. Yusuf, CV ve yazılar gelmeden önce testleri geçen altyapı sürümünün `main` üzerinden dağıtılmasını istedi. Portfolyo, vaka ve iki yazı hazır olduğunda paylaşılacak.

### Tasarım yenileme (2026-12-11)

Beğenilen bir portfolyo sitesinden yalnızca tasarım fikri alındı, kod ve görsel kopyalanmadı.

**Biten:**
- Yeşil vurgu kaldırıldı. Açık tema krem + sarı, koyu tema lacivert + amber. Varsayılan tema açık (`enableSystem` kapalı).
- Sarı yalnızca zeminde kullanılır. Metin vurgusu için `--accent-text` token'ı var (kontrast).
- Butonlar kalın kenarlık ve sert gölge, hero grid çizgili ve sarı ışıklı.
- Hizmetler (3 kart) ve Yetenekler (kategorili, `simple-icons` logolu) bölümleri eklendi. Marka renkleri `lib/technologies.ts`'de toplandı (ham renk kuralının ikinci istisnası, ilki `lib/og.tsx`). Siyah logolar `currentColor` kullanır.
- `merhaba-dunya.mdx` test yazısı silindi.

**Sıradaki:**
1. Hero'ya "Ben kimim?" satırı (konum, eğitim). Fotoğraf Yusuf'a bağlı.
2. Sağ kolon (Güncellemeler) boşluğu.
3. Sanity'deki "Blog yayın testi" yazısını Yusuf siler. `ornek-*` MDX'leri gerçek yazılar gelince silinir.

**Fikir (sonraya):**
- `/projeler` sayfasında tüm public GitHub repoları, ana sayfada elle seçilmiş projeler.
- GitHub katkı takvimi ve yıllık katkı sayısı: GraphQL `contributionsCollection`, token gerekir (`read:user`, Vercel env, repoya girmez). Token yoksa ya da hata olursa bölüm gizlenir, build kırılmaz. Takvim kendi renklerimizle çizilir.

### Sıradaki işler

1. **İçerik paneli.** Vercel'de Sanity üzerinden tetiklenen üretim dağıtımını doğrula.
2. **İçerik.** Yusuf iki blog yazısını ve ana sayfa girişini panelden yayımlar.
3. **Son yerel kontrol.** İçerik geldikten sonra lint, build ve mobil Lighthouse çalıştır. Yayına girecek yazıların listede ve sitemap'te yer aldığını, klavye odağını ve mobil görünümü doğrula.
4. **Son yayın kontrolü.** Vercel dağıtımını doğrula. Canlıda LinkedIn paylaşım görselleri, Rich Results Test, sitemap ve Search Console kontrollerini yap.

Kodlama ve kontroller Codex'te. Vaka, ana sayfa girişi ve blog metinlerini Yusuf sağlar.

**Bekleyen küçük işler:**
- Ana sayfa giriş metni LinkedIn'den alındı, Yusuf kendi cümleleriyle düzenleyecek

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
  - [x] `Footer` (GitHub, LinkedIn, e-posta)
  - [x] Ana sayfa iskeleti (`Card` bileşeni, Ders Çınarı kartı; giriş metni LinkedIn'den, Yusuf sonra kendi cümleleriyle düzenleyecek)
- [x] **Blok 2: Blog altyapısı:** `lib/content.ts` + zod, `mdx-components.tsx`, Callout, Figure, kod renklendirme, `/blog` ve `/blog/[slug]`
- [ ] **Blok 3: Sayfalar ve profil**
  - [x] `/projeler`, üç proje detay sayfası, `/hakkimda`, 404 ve üç proje kartının görselleri
  - [x] Telefon ve adres içermeyen CV PDF ve e-posta bağlantıları
  - [x] Ders Çınarı vaka metni
  - [ ] Ana sayfa giriş metni
- [x] **Blok 4: SEO altyapısı:** metadata, canonical, `sitemap.ts`, `robots.ts`, JSON-LD (Person, BlogPosting), OG şablonu (`og.png` route handler ile, R8)
  - [ ] Analitiği etkinleştirme kararı ve gerekirse Vercel'de Cloudflare token'ı
- [ ] **Blok 5: Kontrol ve yayın:** Lighthouse, erişilebilirlik, mobil, LinkedIn OG testi, Search Console
- [ ] **İçerik (kodla paralel, Yusuf yazar):**
  - [x] Ders Çınarı vaka çalışması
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

- [x] Mevcut altı içerik sayfasında benzersiz title, 160 karakteri aşmayan description ve doğru canonical adresi
- [x] Yerel statik önizlemede `sitemap.xml` ve `robots.txt` erişilebilir, örnek yazı sitemap dışında
- [x] Örnek yazı ana sayfa ve blog listesi dışında, doğrudan önizleme rotası çalışıyor
- [x] Geliştirme bağımlılıklarında çevrimiçi `npm audit` 0 bulgu
- [ ] Canlı sitede `sitemap.xml` ve `robots.txt` kontrolü, Search Console'a sitemap gönderimi
- [ ] JSON-LD Rich Results Test'ten geçiyor
- [ ] OG görselleri LinkedIn Post Inspector'da doğru görünüyor, Türkçe karakterler bozuk değil
- [x] Yerel statik çıktıda mobil Lighthouse: ana sayfa 100, Projeler 99, Ders Çınarı detayı 97 performans puanı. Üç sayfada erişilebilirlik, en iyi uygulamalar ve SEO 100.
- [ ] Son içerik ve yayın ortamıyla mobil Lighthouse kontrolünü tekrarla.
- [ ] Klavyeyle tam gezinme, görünür focus, skip link
- [x] Açık ve koyu tema tasarım token'larında metin ve zemin eşleşmeleri en az 4,57:1
- [x] Mevcut altı içerik sayfasında görsellerde `alt`, sayfa başına tek `h1`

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

## 13 Aralık 2026 — Yazılım günlüğü

Yusuf, YouTube ve ayrı Instagram hesabını kendisi açınca devam edilecek. Hedef kullanıcı adı `@yusufgurkan.dev` (müsaitlik doğrulanmadı), görünen ad Yusuf Gürkan. Bütçe 0 TL. Site yusufgurkan.vercel.app adresinde kalacak. Alan adı satın alınmayacak.

Amaç yapılan işleri belgelemek, yeni insanlarla tanışmak ve portföyü tanıtmak. Haftada bir ortak Reels/Shorts denemesi. Yüz görünmeyecek. Yusuf kendi sesini, masa ve çalışma ortamı çekimlerini, gerçek proje kayıtlarını kullanacak. Yapay zekâ giriş, geçiş ve altyazılara destek olabilir. LinkedIn’de blog yazıları paylaşılabilir, videolar otomatik aktarılmayacak.

Hesaplar açılınca önce sarı, krem ve siyah YG logosu, kanal bannerı ve kısa terminal girişi hazırlanacak. İlk video “Yazılım günlüğü 001” yaklaşık 35 saniye. Terminal açılışı, masa çekimi, Ders Çınarı, Zirve Sanayi ve Gürkan Mobilya ekranları, kod editörü, kişisel site ve YG kapanışı. Kayıtlarda özel veriler gizlenecek. Seslendirme ve kurgu hesaplar açıldıktan sonra netleştirilecek.

## 13 Aralık 2026 — Kişisel site yayın özeti

Önceki görev listelerinde aynı konular için bu özet geçerli. Site https://yusufgurkan.vercel.app üzerinde yayında. Son site commit'i 7586588. Sanity içerikleri Git dışında.

- 18bc027 — Blog tasarımı, kategoriler, okuma süresi, ilgili projeler ve paylaşım bağlantıları. Sanity'de mezuniyet sonrası projeler, Ders Çınarı'nın genetik algoritması ve servis bakım formu üzerine üç yazı yayımlandı. Yayın testi taslağa taşındı. Sanity yayınıyla Vercel dağıtımı doğrulandı. Yusuf, bilinen proje deneyimlerinden yola çıkarak blog metinlerini yazma işini devretti.
- 566d34f — Ana sayfa ve sağ panel yenilendi. Her grupta en fazla dört kayıt var. Yayın kontrolünde üç yazı, dört GitHub deposu ve bir LinkedIn gönderisi görüldü. GitHub derlemede güncelleniyor. LinkedIn bağlantıları Sanity ana sayfa alanından elle ekleniyor.
- 9b1f56f, e7cec16, 81d60c4 — Proje metinleri ve galerileri yenilendi. Projelerde gerçek site ekranları, blogda çizimler tercih edildi. Ders Çınarı galerisinde yalnızca açık temalı masaüstü görüntüleri kullanılacak. Telefon görseli kaldırıldı.
- 7586588 — Next.js favicon yerine sarı YG simgeleri yayımlandı. ICO, SVG ve Apple simgesi canlıda doğrulandı.
- Lint, üretim derlemesi ve Chrome'da farklı genişliklerde düzen kontrolleri geçti. Son değişikliklerden sonra fiziksel telefon, Lighthouse ve Search Console kontrolleri doğrulanmadı.

### Öneriler (henüz uygulanmadı)

1. Sanity'deki “Zırve Sanayi” etiketini ve yayımlanmış metinleri “Zirve Sanayi” yazımı için kontrol et. Mevcut adresleri koru.
2. İlgili proje sayfalarından blog yazılarına geri bağlantı ekle. Proje sonlarına kısa bir e-posta çağrısı koy.
3. Eklenen görsellerden sonra mobil Lighthouse, klavye kullanımı ve LinkedIn paylaşım önizlemelerini kontrol et.
4. İlk video yayımlandığında ilgili proje sayfasına video bağlantısı ekle. Sosyal medya planı yukarıda. Hesapları Yusuf açacak.
