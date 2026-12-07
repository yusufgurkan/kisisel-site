import { site } from "@/lib/site";
import { Container } from "./container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border">
      <Container className="flex flex-col gap-2 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.name}
        </p>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {site.social.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {item.label}
                <span className="sr-only"> (yeni sekmede açılır)</span>
              </a>
            </li>
          ))}
          {site.profileLinks.emailHref && (
            <li>
              <a
                href={site.profileLinks.emailHref}
                className="hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                E-posta
              </a>
            </li>
          )}
        </ul>
      </Container>
    </footer>
  );
}
