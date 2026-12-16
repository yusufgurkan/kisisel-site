import type { LinkedProject } from "@/lib/projects";
import { Card } from "@/components/ui/card";

export function ProjectTile({ project }: { project: LinkedProject }) {
  return (
    <Card className="flex h-full flex-col items-start gap-2">
      <h3 className="text-lg font-bold tracking-tight">{project.name}</h3>
      <p className="text-sm leading-6 text-muted">{project.description}</p>
      <p className="text-sm text-muted">{project.technologies}</p>
      {project.links.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-4 pt-2">
          {project.links.map(({ label, href }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="title-link text-sm">
              {label} ↗
            </a>
          ))}
        </div>
      )}
    </Card>
  );
}
