import Image from "next/image";
import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import type { ProjectImage, ProjectTone } from "@/lib/projects";

const styles = {
  row: {
    card: "grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_16rem] sm:gap-6",
    preview: "w-full max-w-64",
  },
  tile: {
    card: "flex h-full flex-col gap-4",
    preview: "order-first w-full max-w-60",
  },
};

export function ProjectCard({
  children,
  image,
  tone,
  prioritizeImage = false,
  variant = "row",
}: {
  children: ReactNode;
  image: ProjectImage;
  tone: ProjectTone;
  prioritizeImage?: boolean;
  variant?: keyof typeof styles;
}) {
  const style = styles[variant];

  return (
    <Card className={`project-card tone-${tone} ${style.card}`}>
      <div>{children}</div>
      <div className={`project-preview ${style.preview}`}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={prioritizeImage ? "eager" : "lazy"}
          fetchPriority={prioritizeImage ? "high" : undefined}
          className="block h-auto w-full"
        />
      </div>
    </Card>
  );
}
