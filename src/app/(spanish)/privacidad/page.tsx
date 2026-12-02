import PortfolioPrivacyPage from "@/components/portfolio/privacy-page";
import { createPortfolioPublicMetadata } from "@/lib/portfolio-seo";

export const metadata = createPortfolioPublicMetadata("es", "privacy");
export default function SpanishPrivacy() { return PortfolioPrivacyPage({ locale: "es", surface: "public" }); }
