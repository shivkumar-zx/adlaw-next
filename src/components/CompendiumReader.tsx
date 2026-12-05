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
  penalty: string;
  holding: string;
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

const PARTS = [
  "Part I: Foundations",
  "Part II: Medium-Based Playbooks",
  "Part III: Sector-Wise Regulation",
  "Part IV: Emerging Concerns",
  "Part V: Practical Toolkit",
];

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
  const directCaseIds = new Set((activeChapter.relatedCaseLaws || []).map(extractId).filter(Boolean));
  const directArticleIds = new Set((activeChapter.relatedArticles || []).map(extractId).filter(Boolean));

  const linkedCases = caseLaws.filter((cl) => {
    if (directCaseIds.has(String(cl.id))) return true;
    const relIds = (cl.linkedChapters || []).map(extractId);
    if (relIds.includes(activeId)) return true;
    const nums = Array.isArray(cl.chapterNumbers) ? cl.chapterNumbers : [];
    return nums.includes(activeChapter.num);
  });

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
        {/* Left Sidebar: 5 Parts */}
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
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
              </svg>
            </div>
          </div>

          <div className="max-h-[70vh] overflow-y-auto divide-y divide-slate-100">
            {PARTS.map((part) => {
              const partChapters = filteredChapters.filter((c) => c.part === part);
              if (partChapters.length === 0) return null;
              return (
                <div key={part} className="py-2">
                  <div className="px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-teal bg-slate-50">
                    {part}
                  </div>
                  <div className="divide-y divide-slate-50">
                    {partChapters.map((c) => {
                      const isActive = c.slug === activeChapter.slug;
                      return (
                        <Link
                          key={c.slug}
                          href={`/compendium/${c.slug}`}
                          className={`block px-4 py-2.5 text-xs transition-colors ${
                            isActive
                              ? "bg-ambercta-soft text-ambercta font-bold border-l-4 border-ambercta"
                              : "text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <span className="font-mono text-[10px] mr-1.5 opacity-75">
                            {String(c.num).padStart(2, "0")}
                          </span>
                          {c.title}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Right Main Chapter Reader */}
        <div className="lg:col-span-8 xl:col-span-9 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
          {/* Header */}
          <div className="border-b border-slate-200 pb-5">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-1 rounded-full bg-navy text-white text-xs font-bold">
                Chapter {String(activeChapter.num).padStart(2, "0")}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-teal-soft text-teal text-xs font-semibold">
                {activeChapter.part}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-navy">
              {activeChapter.title}
            </h1>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(activeChapter.statutes || []).map((s, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200"
                >
                  {s.name}
                </span>
              ))}
            </div>
          </div>

          {/* Subtabs */}
          <div className="flex flex-wrap gap-2 border-b border-slate-200">
            <button
              onClick={() => setSubtab("guide")}
              className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                subtab === "guide"
                  ? "border-ambercta text-ambercta"
                  : "border-transparent text-slate-600 hover:text-navy"
              }`}
            >
              Regulatory Guide
            </button>
            <button
              onClick={() => setSubtab("cases")}
              className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                subtab === "cases"
                  ? "border-ambercta text-ambercta"
                  : "border-transparent text-slate-600 hover:text-navy"
              }`}
            >
              Linked Case Laws ({linkedCases.length})
            </button>
            <button
              onClick={() => setSubtab("blogs")}
              className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                subtab === "blogs"
                  ? "border-ambercta text-ambercta"
                  : "border-transparent text-slate-600 hover:text-navy"
              }`}
            >
              Related Articles ({linkedArticles.length})
            </button>
          </div>

          {/* Subtab Content */}
          {subtab === "guide" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-teal mb-2">
                  Regulatory Overview
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {activeChapter.overview}
                </p>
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
            <div className="space-y-3">
              {linkedCases.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">
                  No case laws linked directly to this chapter yet.
                </p>
              ) : (
                linkedCases.map((cl) => (
                  <Link
                    key={cl.id}
                    href={`/case-laws/${cl.slug}`}
                    className="block p-4 rounded-xl border border-slate-200 hover:border-teal transition-all bg-slate-50"
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-navy text-white">
                        {cl.authority}
                      </span>
                      <span className="text-xs text-slate-500">{cl.citation}</span>
                    </div>
                    <div className="font-serif font-bold text-navy">{cl.title}</div>
                    <p className="text-xs text-slate-600 mt-1">{cl.holding}</p>
                  </Link>
                ))
              )}
            </div>
          )}

          {subtab === "blogs" && (
            <div className="space-y-3">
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

          {/* Prev / Next Chapter Footer */}
          <div className="pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
            {prevChapter ? (
              <Link
                href={`/compendium/${prevChapter.slug}`}
                className="text-xs font-semibold text-navy hover:text-ambercta"
              >
                &larr; Ch {String(prevChapter.num).padStart(2, "0")}: {prevChapter.title}
              </Link>
            ) : (
              <span />
            )}
            {nextChapter && (
              <Link
                href={`/compendium/${nextChapter.slug}`}
                className="text-xs font-semibold text-navy hover:text-ambercta text-right"
              >
                Ch {String(nextChapter.num).padStart(2, "0")}: {nextChapter.title} &rarr;
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
