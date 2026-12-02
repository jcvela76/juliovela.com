import PortfolioHomePage, { portfolioHomeMetadata } from "@/components/portfolio/home-page";

export const dynamic = "force-dynamic";
export const metadata = portfolioHomeMetadata("en");
export default function EnglishPortfolioPreviewPage() {
  return PortfolioHomePage({ locale: "en" });
}
