import PortfolioCasePage from "@/components/portfolio/case-page";
import { createPortfolioPublicMetadata } from "@/lib/portfolio-seo";
import { portfolioProjects } from "@/lib/portfolio-projects";

type Props = { params: { slug: string } };
export const dynamicParams = false;
export function generateStaticParams() { return portfolioProjects.map(({ id }) => ({ slug: id })); }
export function generateMetadata({ params }: Props) { return createPortfolioPublicMetadata("en", params.slug); }
export default function EnglishCase({ params }: Props) { return PortfolioCasePage({ slug: params.slug, locale: "en", surface: "public" }); }
