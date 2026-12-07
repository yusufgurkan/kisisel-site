import Image from "next/image";
import type { ReactNode } from "react";

export function Figure({
  src,
  alt,
  width,
  height,
  prioritizeImage = false,
  children,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  prioritizeImage?: boolean;
  children?: ReactNode;
}) {
  return (
    <figure>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={prioritizeImage ? "eager" : "lazy"}
        fetchPriority={prioritizeImage ? "high" : undefined}
        className="h-auto max-w-full rounded-lg"
      />
      {children && <figcaption>{children}</figcaption>}
    </figure>
  );
}
