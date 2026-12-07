import Link from "next/link";
import { Container } from "@/components/layout/container";

export default function NotFound() {
  return (
    <Container className="space-y-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">
        404 · Sayfa bulunamadı
      </h1>
      <Link
        href="/"
        className="inline-block text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Ana sayfaya dön
      </Link>
    </Container>
  );
}
