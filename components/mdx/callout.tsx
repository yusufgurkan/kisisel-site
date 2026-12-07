import type { ReactNode } from "react";

export function Callout({
  title = "Not",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className="my-6 rounded-lg border border-border bg-accent-soft px-5 py-1">
      <p className="font-semibold">{title}</p>
      {children}
    </aside>
  );
}
