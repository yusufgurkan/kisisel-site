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
        <ul className="flex flex-wrap items-center gap-1">
          {site.social.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link"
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
                className="nav-link"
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
