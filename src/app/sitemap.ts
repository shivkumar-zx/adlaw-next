import type { MetadataRoute } from "next";
import { getAllArticles, getAllCaseLaws, getAllChapters } from "@/lib/payload";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const [chapters, caseLaws, articles] = await Promise.all([
    getAllChapters(),
    getAllCaseLaws(),
    getAllArticles(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/compendium`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/case-laws`, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/articles`, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/stakeholders`, changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/toolkit`, changeFrequency: "monthly", priority: 0.8 },
  ];

  const chapterRoutes: MetadataRoute.Sitemap = chapters.map((c) => ({
    url: `${baseUrl}/compendium/${c.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const caseLawRoutes: MetadataRoute.Sitemap = caseLaws.map((cl) => ({
    url: `${baseUrl}/case-laws/${cl.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${baseUrl}/articles/${a.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...chapterRoutes, ...caseLawRoutes, ...articleRoutes];
}
