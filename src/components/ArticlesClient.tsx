"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { ArticleDoc } from "@/lib/types";

interface ChapterLite {
  num: number;
  slug: string;
  title: string;
}

const CATEGORIES = [
  "All",
  "AI & Tech",
  "Consumer Protection",
  "Sector Deep-Dives",
  "Influencer Economy",
  "Policy Watch",
];

export function ArticlesClient({
  initialArticles,
  chapters,
}: {
  initialArticles: ArticleDoc[];
  chapters: ChapterLite[];
}) {
  const [category, setCategory] = useState("All");

  const filtered =
    category === "All"
      ? initialArticles
      : initialArticles.filter((a) => a.category === category);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-teal">
          Editorial &amp; Expert Commentary
        </span>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-navy mt-1">
          Blogs, Articles &amp; Policy Briefs
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Deep-dives by Khaitan &amp; Co legal experts, ASCI policy leaders, and industry stakeholders.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              category === cat
                ? "bg-navy text-white"
                : "bg-white text-slate-700 border border-slate-200 hover:border-navy"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles Container: Dark Navy Lead Card + 3-Column Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
          No articles in this category yet.
        </div>
      ) : (
        <div className="space-y-6">
          {(() => {
            const [lead, ...rest] = filtered;
            const leadCh = chapters.find((c) => c.num === lead.linkedChapter);
            return (
              <>
                <Link
                  href={`/articles/${lead.slug}`}
                  className="block bg-gradient-to-r from-navy to-navy-light text-white rounded-2xl p-6 sm:p-8 shadow-md hover:shadow-lg transition-all"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-ambercta text-white font-bold">
                      {lead.category}
                    </span>
                    <span className="text-slate-300">
                      {lead.publishedDate} &middot; {lead.readTime || "5 min read"}
                    </span>
                    {leadCh && (
                      <span className="text-teal-200 font-semibold">
                        Linked: Ch {String(leadCh.num).padStart(2, "0")}
                      </span>
                    )}
                  </div>
                  <h2 className="font-serif font-bold text-2xl sm:text-3xl leading-snug text-white">
                    {lead.title}
                  </h2>
                  <p className="text-sm text-slate-300 mt-3 max-w-3xl leading-relaxed">
                    {lead.excerpt}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                    <span>
                      By <strong className="text-white">{lead.author}</strong> &middot; {lead.role}
                    </span>
                    <span className="text-amber-300 font-bold">Read Full Article &rarr;</span>
                  </div>
                </Link>

                {rest.length > 0 && (
                  <div className="grid md:grid-cols-3 gap-5">
                    {rest.map((art) => (
                      <Link
                        key={art.id}
                        href={`/articles/${art.slug}`}
                        className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between text-[11px] mb-2">
                            <span className="px-2 py-0.5 rounded-full bg-teal-soft text-teal font-bold">
                              {art.category}
                            </span>
                            <span className="text-slate-400">{art.readTime || "4 min read"}</span>
                          </div>
                          <h3 className="font-serif font-bold text-lg text-navy leading-snug">
                            {art.title}
                          </h3>
                          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                            {art.excerpt}
                          </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                          <span className="font-semibold text-navy">{art.author}</span>
                          <span className="text-ambercta font-bold">Read &rarr;</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
}
