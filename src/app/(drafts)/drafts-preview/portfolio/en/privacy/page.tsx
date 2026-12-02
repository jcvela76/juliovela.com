import PortfolioPrivacyPage, { portfolioPrivacyMetadata } from "@/components/portfolio/privacy-page";

export const dynamic = "force-dynamic";
export const metadata = portfolioPrivacyMetadata("en");
export default function EnglishPortfolioPrivacyPage() {
  return PortfolioPrivacyPage({ locale: "en" });
}
