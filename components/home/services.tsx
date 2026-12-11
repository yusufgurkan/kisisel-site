import { Card } from "@/components/ui/card";
import { site } from "@/lib/site";

export function Services() {
  return (
    <ul className="grid gap-3 sm:grid-cols-3">
      {site.profile.services.map(({ title, description }) => (
        <li key={title}>
          <Card className="h-full space-y-2">
            <h3 className="font-semibold">{title}</h3>
            <p className="text-sm leading-6 text-muted">{description}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
