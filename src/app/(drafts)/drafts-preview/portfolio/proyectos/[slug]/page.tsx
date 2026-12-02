import PortfolioCasePage, { portfolioCaseMetadata } from "@/components/portfolio/case-page";

export const dynamic = "force-dynamic";
type Props = { params: { slug: string } };
export function generateMetadata({ params }: Props) {
  return portfolioCaseMetadata(params.slug, "es");
}
export default function SpanishPortfolioCasePage({ params }: Props) {
  return PortfolioCasePage({ slug: params.slug, locale: "es" });
}
