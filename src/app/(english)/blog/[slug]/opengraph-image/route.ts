import ArticleOpenGraphImage, { type ArticleOpenGraphImageProps } from "@/lib/article-social-image";

// A normal route preserves the existing URL; metadata files inside route groups
// receive a generated suffix in Next.js 14.
export { generateStaticParams } from "@/lib/article-social-image";
export const dynamicParams = false;
export function GET(_request: Request, context: ArticleOpenGraphImageProps) {
  return ArticleOpenGraphImage(context);
}
