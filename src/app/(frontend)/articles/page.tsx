import type { Metadata } from "next";
import { getAllArticles, getAllChapters } from "@/lib/payload";
import { ArticlesClient } from "@/components/ArticlesClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blogs, Articles & Policy Briefs",
  description:
    "Expert commentary on Indian advertising law, AI SGI rules, PROGA 2025, dark patterns, and greenwashing.",
};

export default async function ArticlesPage() {
  const [articles, chapters] = await Promise.all([
    getAllArticles(),
    getAllChapters(),
  ]);

  return (
    <ArticlesClient
      initialArticles={articles}
      chapters={chapters.map((c) => ({ num: c.num, slug: c.slug, title: c.title }))}
    />
  );
}
