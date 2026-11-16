import Link from "next/link";

export default function Home() {
  return (
    <main className="p-8 space-y-4">
      <h1>Yusuf Gürkan</h1>
      <p>Site yapım aşamasında.</p>
      <p>Türkçe test: Çınar Şükrü Ğİı ÖöÜüÇç</p>
      <p className="text-muted">İkincil metin (muted): 16 Kasım 2026</p>
      <Link href="/blog/merhaba-dunya" className="text-accent underline">
        Yeşil link (accent)
      </Link>
      <div className="bg-surface border border-border p-4">
        Kart (surface + border)
      </div>
      <div className="bg-accent-soft p-4">
        İpucu kutusu zemini (accent-soft)
      </div>
    </main>
  );
}
