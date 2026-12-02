import PortfolioHomePage from "@/components/portfolio/home-page";
import { createPortfolioPublicMetadata } from "@/lib/portfolio-seo";

export const metadata = createPortfolioPublicMetadata("en");
export default function EnglishHome() { return PortfolioHomePage({ locale: "en", surface: "public" }); }
