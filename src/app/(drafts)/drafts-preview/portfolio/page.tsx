import PortfolioHomePage, { portfolioHomeMetadata } from "@/components/portfolio/home-page";

export const dynamic = "force-dynamic";
export const metadata = portfolioHomeMetadata("es");
export default function PortfolioPreviewPage() {
  return PortfolioHomePage({ locale: "es" });
}
