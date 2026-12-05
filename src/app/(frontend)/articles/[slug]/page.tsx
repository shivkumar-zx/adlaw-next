import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RichText } from "@payloadcms/richtext-lexical/react";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { getAllChapters, getArticleBySlug } from "@/lib/payload";
import type { MediaDoc } from "@/lib/types";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const art = await getArticleBySlug(slug);
  if (!art) return { title: "Article Not Found" };

  const cover =
    art.coverImage && typeof art.coverImage === "object"
      ? (art.coverImage as MediaDoc)
      : null;

  return {
    title: art.seoTitle || art.title,
    description: art.seoDescription || art.excerpt.slice(0, 155),
    openGraph: cover?.url ? { images: [{ url: cover.url }] } : undefined,
  };
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const [art, chapters] = await Promise.all([
    getArticleBySlug(slug),
    getAllChapters(),
  ]);

  if (!art) notFound();

  const linkedCh = chapters.find((c) => c.num === art.linkedChapter);
  const cover =
    art.coverImage && typeof art.coverImage === "object"
      ? (art.coverImage as MediaDoc)
      : null;
  const pdf =
    art.attachment && typeof art.attachment === "object"
      ? (art.attachment as MediaDoc)
      : null;
  const hasRichBody = Boolean(
    art.richBody &&
      typeof art.richBody === "object" &&
      "root" in (art.richBody as Record<string, unknown>)
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">
      <Link
        href="/articles"
        className="inline-flex items-center text-xs font-semibold text-teal hover:underline mb-4"
      >
        &larr; Back to Blogs &amp; Articles
      </Link>

      <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        {cover?.url && (
          <img
            src={cover.url}
            alt={cover.alt || art.title}
            className="w-full max-h-80 object-cover border-b border-slate-200"
          />
        )}

        <div className="p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-teal-soft text-teal font-semibold">
              {art.category}
            </span>
            <span className="text-slate-500">
              {art.publishedDate} &middot; {art.readTime || "4 min read"}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-serif font-bold text-navy leading-tight">
            {art.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <div className="text-sm font-bold text-navy">{art.author}</div>
              <div className="text-xs text-slate-500">{art.role}</div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {pdf?.url && (
                <a
                  href={pdf.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-navy text-white text-xs font-semibold hover:bg-navy-light transition-colors"
                >
                  Download PDF Brief &darr;
                </a>
              )}
              {linkedCh && (
                <Link
                  href={`/compendium/${linkedCh.slug}`}
                  className="px-3 py-1.5 rounded-lg bg-ambercta-soft text-ambercta text-xs font-semibold hover:bg-ambercta hover:text-white transition-colors"
                >
                  Linked: Ch {String(linkedCh.num).padStart(2, "0")} &rarr;
                </Link>
              )}
            </div>
          </div>

          <p className="text-base font-medium text-navy/90 italic bg-slate-50 p-4 rounded-xl border-l-4 border-teal">
            {art.excerpt}
          </p>

          {hasRichBody ? (
            <div className="prose prose-slate max-w-none text-sm sm:text-base text-slate-700 leading-relaxed space-y-3 [&_h2]:font-serif [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy [&_h3]:font-serif [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-navy [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-teal [&_a]:underline">
              <RichText data={art.richBody as SerializedEditorState} />
            </div>
          ) : (
            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
              {art.body}
            </div>
          )}

          {art.comments && art.comments.length > 0 && (
            <div className="pt-6 border-t border-slate-200 space-y-3">
              <h2 className="font-serif font-bold text-lg text-navy">
                Reader Commentary ({art.comments.length})
              </h2>
              {art.comments.map((c, idx) => (
                <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                  <div className="text-xs font-bold text-navy mb-1">{c.author}</div>
                  <div className="text-sm text-slate-600">{c.text}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
