import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllChapters, getCaseLawBySlug } from "@/lib/payload";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cl = await getCaseLawBySlug(slug);
  if (!cl) return { title: "Case Law Not Found" };

  return {
    title: cl.seoTitle || `${cl.title} (${cl.citation})`,
    description: cl.seoDescription || cl.holding.slice(0, 155),
  };
}

export default async function CaseLawDetailPage({ params }: Props) {
  const { slug } = await params;
  const [cl, chapters] = await Promise.all([
    getCaseLawBySlug(slug),
    getAllChapters(),
  ]);

  if (!cl) notFound();

  const nums: number[] = Array.isArray(cl.chapterNumbers) ? cl.chapterNumbers : [];
  const linkedChapters = chapters.filter((c) => nums.includes(c.num));

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">
      <Link
        href="/case-laws"
        className="inline-flex items-center text-xs font-semibold text-teal hover:underline mb-4"
      >
        &larr; Back to Case Law Tracker
      </Link>

      <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-navy text-white text-xs font-bold">
            {cl.authority}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-ambercta-soft text-ambercta text-xs font-semibold">
            {cl.status}
          </span>
          <span className="text-xs font-medium text-slate-500">{cl.citation}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-navy">{cl.title}</h1>

        {cl.penalty && (
          <div className="bg-ambercta-soft/70 border border-ambercta/20 rounded-xl p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-ambercta mb-1">
              Key Penalty / Regulatory Direction
            </div>
            <p className="text-sm font-semibold text-navy">{cl.penalty}</p>
          </div>
        )}

        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-teal mb-2">
            Core Legal Holding
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{cl.holding}</p>
        </div>

        {cl.notes && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Practical Notes
            </div>
            <p className="text-sm text-slate-700">{cl.notes}</p>
          </div>
        )}

        {linkedChapters.length > 0 && (
          <div className="pt-4 border-t border-slate-200">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Linked Compendium Chapters
            </div>
            <div className="flex flex-wrap gap-2">
              {linkedChapters.map((c) => (
                <Link
                  key={c.num}
                  href={`/compendium/${c.slug}`}
                  className="px-3 py-1.5 rounded-lg bg-teal-soft text-teal text-xs font-semibold hover:bg-teal hover:text-white transition-colors"
                >
                  Ch {String(c.num).padStart(2, "0")}: {c.title}
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
