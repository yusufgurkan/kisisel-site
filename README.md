This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## İçerik paneli

Telefon veya bilgisayardan [Sanity Studio](https://yusufgurkan-portfolyo.sanity.studio/) adresine GitHub hesabınla gir. **Blog yazıları** bölümünden yeni yazı oluşturabilir veya bir yazıyı düzenleyebilirsin. Başlık, kısa açıklama, tarih ve yazı gövdesi zorunlu. **Ana sayfa** bölümünden giriş metnini güncelleyebilirsin. Taslaklar Studio'da kalır. **Publish** işlemi üretim derlemesini başlatır ve derleme bitince değişiklikler sitede görünür.

### Bir kerelik kurulum

Studio kurulumu için Node.js 24.15 veya üzeri bir 24.x sürümü kullan.

1. Sanity'de bir proje ve `production` dataset'i oluştur.
2. `studio/.env.local` içine `SANITY_STUDIO_PROJECT_ID` ekle. Dataset adını değiştirdiysen `SANITY_STUDIO_DATASET` de ekle. Repo kökünde `npm ci --prefix studio`, `npm run login --prefix studio` ve `npm run deploy --prefix studio` çalıştır. Son komut panelin `*.sanity.studio` adresini ve sonraki dağıtımlarda `SANITY_STUDIO_APP_ID` olarak kaydedebileceğin uygulama kimliğini verir.
3. Vercel'in Production ortamına aynı proje kimliğini `SANITY_PROJECT_ID` olarak gir. Dataset adı farklıysa `SANITY_DATASET` ekle. Özel dataset kullanıyorsan salt okunur token'ı `SANITY_READ_TOKEN` olarak ekle. Yerel önizleme için aynı değişkenleri repo kökündeki `.env.local` dosyasında kullanabilirsin.
4. Vercel'de üretim dalı için bir Deploy Hook oluştur. URL'sini Sanity'de bir webhook'a ekle. Create, Update ve Delete olaylarını seç. Draft ve Versions seçeneklerini kapalı tut. Filtreyi `_type in ["post", "homePage"]` olarak gir. Deploy Hook URL'sini gizli tut.
5. Panelden içerik yayımla ve Vercel dağıtımını kontrol et. İlk kurulum öncesi derlemede mevcut yerel yazılar ve ana sayfa metni kullanılır. Panelde ana sayfa metni yayımlandığında yeni metin sonraki derlemeye girer.

Yerel paneli açmak için `npm run dev --prefix studio` komutunu kullan. `http://localhost:3333` adresini Sanity projesine kimlik bilgilerine izin veren bir CORS origin olarak ekle.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
