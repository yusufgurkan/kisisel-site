"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";

const navigation = [{ label: "Ana sayfa", href: "/" }, ...site.nav] as const;

const navigationIcons = {
  "/": "M3 10.5 12 3l9 7.5V21H3z M9 21v-7h6v7",
  "/projeler": "M3 7h6l2 2h10v10H3z",
  "/blog": "M4 4h16v16H4z M8 9h8 M8 13h8 M8 17h5",
  "/hakkimda": "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0",
};

export function Header() {
  const pathname = usePathname();
  const { cvHref, emailHref } = site.profileLinks;

  return (
    <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 border-b border-border px-4 py-3 sm:px-6 lg:sticky lg:top-0 lg:flex lg:min-h-dvh lg:max-h-dvh lg:flex-col lg:items-stretch lg:gap-8 lg:self-start lg:overflow-y-auto lg:border-r lg:border-b-0 lg:pt-8 lg:pr-4 lg:pb-6 lg:pl-1">
      <Link href="/" className="nav-link gap-2.5 pl-0">
        <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-lg border-2 border-foreground bg-accent font-mono text-xs font-semibold text-on-accent">
          YG
        </span>
        <span className="text-sm font-semibold text-foreground">
          {site.name}
        </span>
      </Link>
      <nav aria-label="Ana menü" className="col-span-2 row-start-2">
        <ul className="flex flex-wrap gap-1 text-sm lg:flex-col">
          {navigation.map(({ href, label }) => {
            const current = pathname === href;
            const inSection = href !== "/" && pathname.startsWith(`${href}/`);

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={current ? "page" : inSection ? "location" : undefined}
                  className="nav-link gap-2.5 lg:flex lg:min-h-11 lg:px-3"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="hidden size-4 shrink-0 lg:block"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={navigationIcons[href]} />
                  </svg>
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="col-start-2 row-start-1 lg:mt-auto lg:flex lg:flex-col lg:items-start lg:gap-3">
        <div className="hidden text-sm lg:flex lg:flex-col">
          {cvHref && <a href={cvHref} className="nav-link">CV (PDF)</a>}
          {emailHref && <a href={emailHref} className="nav-link">İletişim</a>}
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
