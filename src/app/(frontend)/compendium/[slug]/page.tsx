import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllArticles,
  getAllCaseLaws,
  getAllChapters,
  getChapterBySlug,
} from "@/lib/payload";
import { CompendiumReader } from "@/components/CompendiumReader";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const chapter = await getChapterBySlug(slug);
  if (!chapter) return { title: "Chapter Not Found" };

  return {
    title: chapter.seoTitle || `Ch ${String(chapter.num).padStart(2, "0")}: ${chapter.title}`,
    description: chapter.seoDescription || chapter.overview.slice(0, 155),
  };
}

export default async function ChapterPage({ params }: Props) {
  const { slug } = await params;
  const [chapters, activeChapter, caseLaws, articles] = await Promise.all([
    getAllChapters(),
    getChapterBySlug(slug),
    getAllCaseLaws(),
    getAllArticles(),
  ]);

  if (!activeChapter) notFound();

  return (
    <CompendiumReader
      chapters={chapters}
      activeChapter={activeChapter}
      caseLaws={caseLaws}
      articles={articles}
    />
  );
}
