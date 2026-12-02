import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <main>
      <Container className="space-y-12 py-12">
        <section className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight">{site.name}</h1>
          <p>
            Bir fikri tasarımdan yayına, yayından bakıma kadar götürmeyi
            seviyorum. Mersin Üniversitesi Bilişim Sistemleri ve Teknolojileri
            bölümünden 2026&apos;da mezun oldum.
          </p>
          <p>
            Kocaeli Büyükşehir ve Kandıra belediyelerinde staj yaparak web
            uygulaması geliştirme, ağ yapılandırma ve hata ayıklama deneyimi
            kazandım.
          </p>
          <p className="font-mono text-sm text-muted">
            JavaScript · TypeScript · React · Next.js · Python · PostgreSQL ·
            Supabase
          </p>
        </section>

        <section className="space-y-4" aria-labelledby="projeler">
          <h2 id="projeler" className="text-xl font-semibold">
            Projeler
          </h2>
          <Card>
            <h3 className="font-semibold">
              <a
                href="https://derscinari.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Ders Çınarı
                <span className="sr-only"> (yeni sekmede açılır)</span>
              </a>
            </h3>
            <p className="mt-2 text-muted">
              Öğrencinin sınav tarihlerine ve müsait günlerine göre genetik
              algoritmayla haftalık çalışma planı çıkaran, gerçek kullanıcılara
              açık bir web uygulaması.
            </p>
            <p className="mt-3 font-mono text-sm text-muted">
              React · Vite · Supabase · Cloudflare Pages
            </p>
          </Card>
        </section>

        <section className="space-y-4" aria-labelledby="yazilar">
          <h2 id="yazilar" className="text-xl font-semibold">
            Son yazılar
          </h2>
          <p className="text-muted">Yazılar yakında.</p>
        </section>
      </Container>
    </main>
  );
}
