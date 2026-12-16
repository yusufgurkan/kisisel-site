import { Card } from "@/components/ui/card";
import { TechChip } from "@/components/ui/tech-chip";
import { skillGroups } from "@/lib/technologies";

export function SkillGroups() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {skillGroups.map(({ title, items }) => (
        <Card key={title} className="space-y-3">
          <h3 className="font-mono text-xs font-semibold tracking-widest text-muted uppercase">{title}</h3>
          <ul className="flex flex-wrap gap-2">
            {items.map((technology) => (
              <TechChip key={technology.name} {...technology} />
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
}
