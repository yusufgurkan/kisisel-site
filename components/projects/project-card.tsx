import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ProjectArt } from "./project-art";

export function ProjectCard({ project, tile = false, home = false }: {
  project: Project;
  tile?: boolean;
  home?: boolean;
}) {
  const Heading = home ? "h3" : "h2";
  return (
    <article className={`project-card tone-${project.tone} h-full overflow-hidden rounded-2xl border border-border bg-surface`}>
      <Link href={`/projeler/${project.slug}`} className={`group grid h-full ${tile ? "grid-rows-[auto_1fr]" : "sm:grid-cols-[42%_1fr]"}`}>
        <ProjectArt project={project} />
        <div className="flex flex-col items-start gap-2 p-5 sm:p-6">
          <p className="text-sm font-semibold text-accent-text">{project.category}</p>
          <Heading className="text-2xl font-bold tracking-tight">{project.name}</Heading>
          <p className="mb-2 leading-6 text-muted">{project.description}</p>
          {!home && <p className="mb-2 text-sm text-muted">{project.technologies}</p>}
          <span className="mt-auto text-sm font-semibold group-hover:underline">Projeyi incele ↗</span>
        </div>
      </Link>
    </article>
  );
}
