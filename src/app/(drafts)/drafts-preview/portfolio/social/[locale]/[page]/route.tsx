import { portfolioSocialImage } from "@/lib/portfolio-social-image";
export const dynamic = "force-dynamic";
export function GET(_request: Request, { params }: { params: { locale: string; page: string } }) {
  return portfolioSocialImage(params.locale, params.page, "draft");
}
