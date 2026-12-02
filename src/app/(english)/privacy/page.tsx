import PortfolioPrivacyPage from "@/components/portfolio/privacy-page";
import { createPortfolioPublicMetadata } from "@/lib/portfolio-seo";

export const metadata = createPortfolioPublicMetadata("en", "privacy");
export default function EnglishPrivacy() { return PortfolioPrivacyPage({ locale: "en", surface: "public" }); }
