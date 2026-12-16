import type { Technology } from "@/lib/technologies";

export function TechChip({ name, path, hex }: Technology) {
  return (
    <li className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium">
      {path && (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4 shrink-0"
          fill={hex ? `#${hex}` : "currentColor"}
        >
          <path d={path} />
        </svg>
      )}
      {name}
    </li>
  );
}
