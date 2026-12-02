import PortfolioPrivacyPage, { portfolioPrivacyMetadata } from "@/components/portfolio/privacy-page";

export const dynamic = "force-dynamic";
export const metadata = portfolioPrivacyMetadata("es");
export default function SpanishPortfolioPrivacyPage() {
  return PortfolioPrivacyPage({ locale: "es" });
}
