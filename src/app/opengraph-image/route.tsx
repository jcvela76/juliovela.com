import OpenGraphImage from "@/components/legacy-opengraph-image";

// Preserve the existing image URL without injecting global file-based metadata
// above the language-specific root layouts.
export const dynamic = "force-static";
export function GET() {
  return OpenGraphImage();
}
