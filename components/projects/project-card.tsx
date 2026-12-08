import Image from "next/image";
import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import type { ProjectImage } from "@/lib/projects";

const previewFit = {
  top: "object-cover object-top",
  cover: "object-cover",
  contain: "object-contain p-5",
};

export function ProjectCard({
  children,
  image,
  prioritizeImage = false,
  featured = false,
}: {
  children: ReactNode;
  image: ProjectImage;
  prioritizeImage?: boolean;
  featured?: boolean;
}) {
  const layout = featured
    ? "grid gap-4"
    : "grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,15rem)] sm:gap-6";

  return (
    <Card className={layout}>
      <div>{children}</div>
      <div className="overflow-hidden rounded-md border border-border bg-background">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={prioritizeImage ? "eager" : "lazy"}
          fetchPriority={prioritizeImage ? "high" : undefined}
          className={`${featured ? "aspect-[16/8]" : "aspect-video"} w-full ${previewFit[image.fit]}`}
        />
      </div>
    </Card>
  );
}
