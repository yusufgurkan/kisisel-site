import { renderOpenGraphImage } from "@/lib/og";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return renderOpenGraphImage(site.name, "Kişisel site");
}
