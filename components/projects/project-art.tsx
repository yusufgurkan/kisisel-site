import Image from "next/image";
import type { Project } from "@/lib/projects";

export function ProjectArt({ project }: { project: Project }) {
  return (
    <div className="grid h-full place-items-center bg-surface p-3 sm:p-4" style={{
      background: "color-mix(in srgb, var(--section-accent, var(--accent)) 16%, var(--surface))",
    }}>
      <Image {...project.image} alt={project.image.alt} className="h-auto w-full rounded-lg border border-border shadow-md" />
    </div>
  );
}
