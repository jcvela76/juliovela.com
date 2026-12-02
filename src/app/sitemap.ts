import type { MetadataRoute } from "next";
import { readApprovedBlogPosts } from "@/lib/content/blog";
import { siteMetadata } from "@/lib/seo";
import { portfolioProjects } from "@/lib/portfolio-projects";
import { portfolioPublicPath } from "@/lib/portfolio-seo";

const staticRoutes = [
  { path: "/blog", priority: 0.8 },
  { path: "/es/blog", priority: 0.8 },
  { path: "/disclosures", priority: 0.2 },
] as const;

function urlFor(path: string) {
  return new URL(path, siteMetadata.baseUrl).toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = staticRoutes.map((route) => ({
    url: urlFor(route.path),
    changeFrequency: "monthly" as const,
    priority: route.priority,
  }));

  const articleEntries = readApprovedBlogPosts("production", "main").map((post) => ({
    url: urlFor(post.routePath),
    lastModified: post.date,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const portfolioEntries = (["es", "en"] as const).flatMap(locale => [undefined, ...portfolioProjects.map(project => project.id), "privacy"].map(id => ({
    url: urlFor(portfolioPublicPath(locale, id)),
    changeFrequency: "monthly" as const,
    priority: id === undefined ? 1 : id === "privacy" ? 0.2 : 0.8,
  })));
  return [...portfolioEntries, ...staticEntries, ...articleEntries];
}
