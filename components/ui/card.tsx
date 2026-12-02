export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <article
      className={`rounded-lg border border-border bg-surface p-5 ${className}`}
    >
      {children}
    </article>
  );
}
