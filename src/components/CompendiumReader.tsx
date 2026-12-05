"use client";

import React, { useState } from "react";
import Link from "next/link";

interface ChapterDoc {
  id: number | string;
  num: number;
  slug: string;
  part: string;
  title: string;
  statutes?: { name: string }[] | null;
  overview: string;
  mandates?: { point: string }[] | null;
  penalties: string;
  illustration: string;
  relatedCaseLaws?: (number | string | { id: number | string })[] | null;
  relatedArticles?: (number | string | { id: number | string })[] | null;
}

interface CaseLawLite {
  id: number | string;
  slug: string;
  title: string;
  citation: string;
  authority: string;
  status: string;
  penalty?: string | null;
  holding: string;
  notes?: string | null;
  linkedChapters?: (number | string | { id: number | string })[] | null;
  chapterNumbers?: unknown;
}

interface ArticleLite {
  id: number | string;
  slug: string;
  title: string;
  author: string;
  role: string;
  category: string;
  publishedDate: string;
  excerpt: string;
  relatedChapter?: number | string | { id: number | string } | null;
  linkedChapter?: number | null;
}

function extractId(val: number | string | { id: number | string } | null | undefined): string | null {
  if (val === null || val === undefined) return null;
  if (typeof val === "object" && "id" in val) return String(val.id);
  return String(val);
}

function getCasesForChapter(ch: ChapterDoc, caseLaws: CaseLawLite[]): CaseLawLite[] {
  const chId = String(ch.id);
  const directCaseIds = new Set((ch.relatedCaseLaws || []).map(extractId).filter(Boolean));
  return caseLaws.filter((cl) => {
    if (directCaseIds.has(String(cl.id))) return true;
    const relIds = (cl.linkedChapters || []).map(extractId);
    if (relIds.includes(chId)) return true;
    const nums = Array.isArray(cl.chapterNumbers) ? cl.chapterNumbers : [];
    return nums.includes(ch.num);
  });
}

const PARTS = [
  "Part I: Foundations",
  "Part II: Medium-Based Playbooks",
  "Part III: Sector-Wise Regulation",
  "Part IV: Emerging Concerns",
  "Part V: Practical Toolkit",
];

const STATUS_COLORS: Record<string, string> = {
  "Binding Precedent": "bg-navy text-white",
  "Regulatory Order": "bg-ambercta text-white",
  Advisory: "bg-teal text-white",
  "Under Appeal": "bg-slate-600 text-white",
};

export function CompendiumReader({
  chapters,
  activeChapter,
  caseLaws,
  articles,
}: {
  chapters: ChapterDoc[];
  activeChapter: ChapterDoc;
  caseLaws: CaseLawLite[];
  articles: ArticleLite[];
}) {
  const [sidebarFilter, setSidebarFilter] = useState("");
  const [subtab, setSubtab] = useState<"guide" | "cases" | "blogs">("guide");

  const q = sidebarFilter.trim().toLowerCase();
  const filteredChapters = q
    ? chapters.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.overview.toLowerCase().includes(q) ||
          String(c.num).includes(q)
      )
    : chapters;

  const activeId = String(activeChapter.id);
  const linkedCases = getCasesForChapter(activeChapter, caseLaws);

  const directArticleIds = new Set(
    (activeChapter.relatedArticles || []).map(extractId).filter(Boolean)
  );
  const linkedArticles = articles.filter((a) => {
    if (directArticleIds.has(String(a.id))) return true;
    if (extractId(a.relatedChapter) === activeId) return true;
    return a.linkedChapter === activeChapter.num;
  });

  const currentIndex = chapters.findIndex((c) => c.slug === activeChapter.slug);
  const prevChapter = currentIndex > 0 ? chapters[currentIndex - 1] : undefined;
  const nextChapter =
    currentIndex >= 0 && currentIndex < chapters.length - 1
      ? chapters[currentIndex + 1]
      : undefined;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 fade-in">
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: 5 Collapsible Parts */}
        <aside className="lg:col-span-4 xl:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden lg:sticky lg:top-20">
          <div className="p-4 bg-navy text-white">
            <div className="text-xs uppercase tracking-widest text-amber-300 font-bold">
              {chapters.length} Regulatory Chapters
            </div>
            <div className="mt-2 relative">
              <input
                type="text"
                value={sidebarFilter}
                onChange={(e) => setSidebarFilter(e.target.value)}
                placeholder="Filter chapters..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-ambercta"
              />
              <svg
                className="w-3.5 h-3.5 text-slate-300 absolute left-2.5 top-2.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"
                />
              </svg>
            </div>
          </div>

          <div className="max-h-[70vh] overflow-y-auto divide-y divide-slate-100">
            {PARTS.map((part) => {
              const partChapters = filteredChapters.filter((c) => c.part === part);
              if (partChapters.length === 0) return null;
              return (
                <details key={part} open className="group">
                  <summary className="px-4 py-2.5 bg-slate-50 text-xs font-bold uppercase tracking-wider text-navy cursor-pointer flex items-center justify-between hover:bg-slate-100 list-none">
                    <span>{part}</span>
                    <span className="text-slate-400 group-open:rotate-180 transition-transform">
                      &#9662;
                    </span>
                  </summary>
                  <div className="divide-y divide-slate-100">
                    {partChapters.map((c) => {
                      const isActive = c.slug === activeChapter.slug;
                      const count = getCasesForChapter(c, caseLaws).length;
                      return (
                        <Link
                          key={c.slug}
                          href={`/compendium/${c.slug}`}
                          className={`w-full text-left px-4 py-2.5 text-xs flex items-center justify-between gap-2 transition-colors ${
                            isActive
                              ? "bg-teal-soft text-navy font-bold border-l-4 border-ambercta"
                              : "text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <span className="truncate">
                            <span className="font-bold text-teal mr-1.5">
                              {String(c.num).padStart(2, "0")}
                            </span>
                            {c.title}
                          </span>
                          {count > 0 && (
                            <span
                              className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                                isActive
                                  ? "bg-ambercta text-white"
                                  : "bg-slate-200 text-slate-700"
                              }`}
                            >
                              {count}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </details>
              );
            })}
          </div>
        </aside>

        {/* Right Main Chapter Reader */}
        <div className="lg:col-span-8 xl:col-span-9 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
          {/* Top Breadcrumb + Prev/Next */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-xs font-bold uppercase tracking-widest text-teal">
              {activeChapter.part} &middot; Chapter {String(activeChapter.num).padStart(2, "0")}
            </span>
            <div className="flex gap-2">
              {prevChapter && (
                <Link
                  href={`/compendium/${prevChapter.slug}`}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  &larr; Prev
                </Link>
              )}
              {nextChapter && (
                <Link
                  href={`/compendium/${nextChapter.slug}`}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Next &rarr;
                </Link>
              )}
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-navy">
            {activeChapter.title}
          </h1>

          {/* Governing Statutes Pills */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {(activeChapter.statutes || []).map((s, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-md bg-navy/5 text-navy text-xs font-semibold border border-navy/10"
              >
                {s.name}
              </span>
            ))}
          </div>

          {/* Chapter Sub-Tabs */}
          <div className="flex flex-wrap gap-4 border-b border-slate-200 mt-6 mb-6">
            <button
              onClick={() => setSubtab("guide")}
              className={`pb-2.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                subtab === "guide"
                  ? "border-ambercta text-ambercta"
                  : "border-transparent text-slate-500 hover:text-navy"
              }`}
            >
              Chapter Playbook
            </button>
            <button
              onClick={() => setSubtab("cases")}
              className={`pb-2.5 text-sm font-semibold border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
                subtab === "cases"
                  ? "border-ambercta text-ambercta"
                  : "border-transparent text-slate-500 hover:text-navy"
              }`}
            >
              <span>Relevant Case Laws &amp; Updates</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-navy text-white">
                {linkedCases.length}
              </span>
            </button>
            <button
              onClick={() => setSubtab("blogs")}
              className={`pb-2.5 text-sm font-semibold border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
                subtab === "blogs"
                  ? "border-ambercta text-ambercta"
                  : "border-transparent text-slate-500 hover:text-navy"
              }`}
            >
              <span>Related Articles</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-slate-200 text-navy">
                {linkedArticles.length}
              </span>
            </button>
          </div>

          {/* Subtab Content */}
          {subtab === "guide" && (
            <div className="space-y-6 fade-in">
              <div>
                <h2 className="font-serif font-bold text-lg text-navy mb-2">Overview</h2>
                <p className="text-sm text-slate-700 leading-relaxed">{activeChapter.overview}</p>
              </div>

              <div>
                <h2 className="font-serif font-bold text-lg text-navy mb-3">
                  Key Mandates &amp; Prohibitions
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {(activeChapter.mandates || []).map((m, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-teal shrink-0" />
                      <span>{m.point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-xl bg-ambercta-soft border border-ambercta/30">
                <div className="text-xs font-bold uppercase tracking-wider text-ambercta mb-1">
                  Penalties &amp; Enforcement
                </div>
                <p className="text-sm text-navy leading-relaxed font-medium">
                  {activeChapter.penalties}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-teal-soft/70 border border-teal/20">
                <div className="text-xs font-bold uppercase tracking-wider text-teal mb-1">
                  Real-World Illustration
                </div>
                <p className="text-sm text-slate-800 leading-relaxed">
                  {activeChapter.illustration}
                </p>
              </div>

              {activeChapter.num === 22 && (
                <div className="pt-2">
                  <Link
                    href="/toolkit"
                    className="inline-block px-5 py-3 rounded-xl bg-ambercta hover:bg-ambercta-hover text-white font-semibold text-sm shadow-sm"
                  >
                    Open Interactive Compliance Toolkit &amp; Calculator &rarr;
                  </Link>
                </div>
              )}
            </div>
          )}

          {subtab === "cases" && (
            <div className="space-y-4 fade-in">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-600">
                Jurisprudence, CCPA orders, and sectoral advisories linked to Chapter{" "}
                {String(activeChapter.num).padStart(2, "0")}.
              </div>

              {linkedCases.length === 0 ? (
                <div className="text-center py-10 text-sm text-slate-500">
                  No case laws linked to Chapter {String(activeChapter.num).padStart(2, "0")} yet.
                  Click above to log the first update.
                </div>
              ) : (
                linkedCases.map((cl) => (
                  <div
                    key={cl.id}
                    className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                              STATUS_COLORS[cl.status] || "bg-navy text-white"
                            }`}
                          >
                            {cl.status}
                          </span>
                          <span className="text-xs font-semibold text-teal">{cl.authority}</span>
                          <span className="text-xs text-slate-400">&middot;</span>
                          <span className="text-xs font-medium text-slate-600">{cl.citation}</span>
                        </div>
                        <Link href={`/case-laws/${cl.slug}`} className="group">
                          <h3 className="font-serif font-bold text-lg text-navy group-hover:text-ambercta transition-colors">
                            {cl.title}
                          </h3>
                        </Link>
                      </div>
                      <Link
                        href={`/case-laws/${cl.slug}`}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-navy text-xs font-semibold text-navy transition-colors"
                      >
                        View Details
                      </Link>
                    </div>

                    <p className="text-sm text-slate-700 mt-2.5 leading-relaxed">{cl.holding}</p>

                    {cl.penalty && (
                      <div className="mt-3 text-xs font-semibold text-ambercta bg-ambercta-soft px-3 py-1.5 rounded-lg inline-block">
                        Order / Impact: {cl.penalty}
                      </div>
                    )}
                    {cl.notes && (
                      <div className="mt-2 text-xs text-slate-500 italic">
                        Editor Note: {cl.notes}
                      </div>
                    )}

                    {(() => {
                      const relIds = new Set((cl.linkedChapters || []).map(extractId).filter(Boolean));
                      const nums = Array.isArray(cl.chapterNumbers) ? cl.chapterNumbers : [];
                      const linkedChs = chapters.filter(
                        (c) => relIds.has(String(c.id)) || nums.includes(c.num)
                      );
                      if (linkedChs.length === 0) return null;
                      return (
                        <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-semibold text-slate-400 mr-1">
                            Linked Chapters:
                          </span>
                          {linkedChs.map((c) => (
                            <Link
                              key={c.slug}
                              href={`/compendium/${c.slug}`}
                              className="px-2 py-0.5 rounded bg-slate-100 hover:bg-navy hover:text-white text-[11px] font-semibold text-navy transition-colors"
                            >
                              Ch {String(c.num).padStart(2, "0")}
                            </Link>
                          ))}
                        </div>
                      );
                    })()}
                  </div>
                ))
              )}
            </div>
          )}

          {subtab === "blogs" && (
            <div className="space-y-3 fade-in">
              {linkedArticles.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">
                  No articles linked directly to this chapter yet.
                </p>
              ) : (
                linkedArticles.map((art) => (
                  <Link
                    key={art.id}
                    href={`/articles/${art.slug}`}
                    className="block p-4 rounded-xl border border-slate-200 hover:border-teal transition-all bg-slate-50"
                  >
                    <div className="text-xs font-bold text-teal mb-1">
                      {art.category} &middot; {art.publishedDate}
                    </div>
                    <div className="font-serif font-bold text-navy">{art.title}</div>
                    <p className="text-xs text-slate-600 mt-1">{art.excerpt}</p>
                  </Link>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
