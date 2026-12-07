import { renderOpenGraphImage } from "@/lib/og";
import { dersCinari } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return renderOpenGraphImage(dersCinari.name, `Projeler · ${site.name}`);
}
