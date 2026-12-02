import PortfolioHomePage from "@/components/portfolio/home-page";
import { createPortfolioPublicMetadata } from "@/lib/portfolio-seo";

export const metadata = createPortfolioPublicMetadata("es");
export default function SpanishHome() { return PortfolioHomePage({ locale: "es", surface: "public" }); }
