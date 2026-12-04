"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface ArticleDoc {
  id: number | string;
  slug: string;
  title: string;
  author: string;
  role: string;
  category: string;
  publishedDate: string;
  readTime?: string | null;
  linkedChapter?: number | null;
  featured?: boolean | null;
  likes?: number | null;
  excerpt: string;
  body: string;
}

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
  const router = useRouter();
  const [articles, setArticles] = useState<ArticleDoc[]>(initialArticles);
  const [category, setCategory] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [role, setRole] = useState("");
  const [artCategory, setArtCategory] = useState("AI & Tech");
  const [linkedChapter, setLinkedChapter] = useState("1");
  const [excerpt, setExcerpt] = useState("");
  const [body, setBody] = useState("");

  const filtered =
    category === "All" ? articles : articles.filter((a) => a.category === category);

  async function handlePublish(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const slug = `${title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")}-${Date.now().toString().slice(-4)}`;

      const today = new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      });

      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug,
          author,
          role,
          category: artCategory,
          publishedDate: today,
          readTime: "4 min read",
          linkedChapter: Number(linkedChapter),
          featured: false,
          likes: 0,
          excerpt,
          body,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setArticles([data.doc, ...articles]);
        setModalOpen(false);
        setTitle("");
        setAuthor("");
        setRole("");
        setExcerpt("");
        setBody("");
        router.refresh();
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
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
        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-navy hover:bg-navy-light text-white font-semibold text-sm shadow-sm transition-all shrink-0 cursor-pointer"
        >
          + Write / Submit Article
        </button>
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

      {/* Articles Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((art) => {
          const ch = chapters.find((c) => c.num === art.linkedChapter);
          return (
            <article
              key={art.id}
              className={`bg-white rounded-2xl border p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between ${
                art.featured ? "md:col-span-2 border-ambercta/40 bg-ambercta-soft/20" : "border-slate-200"
              }`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {art.featured && (
                    <span className="px-2.5 py-0.5 rounded-full bg-ambercta text-white font-bold">
                      Featured Brief
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-soft text-teal font-semibold">
                    {art.category}
                  </span>
                  <span className="text-slate-500">
                    {art.publishedDate} &middot; {art.readTime || "4 min read"}
                  </span>
                </div>

                <Link href={`/articles/${art.slug}`} className="block group">
                  <h2 className="font-serif font-bold text-xl sm:text-2xl text-navy group-hover:text-ambercta transition-colors">
                    {art.title}
                  </h2>
                </Link>

                <p className="text-sm text-slate-600 leading-relaxed">{art.excerpt}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div>
                  <span className="font-bold text-navy">{art.author}</span>
                  <span className="text-slate-500"> &middot; {art.role}</span>
                </div>
                <div className="flex items-center gap-3">
                  {ch && (
                    <Link
                      href={`/compendium/${ch.slug}`}
                      className="px-2 py-0.5 rounded bg-slate-100 text-navy font-semibold hover:bg-navy hover:text-white transition-colors"
                    >
                      Ch {String(ch.num).padStart(2, "0")}
                    </Link>
                  )}
                  <Link
                    href={`/articles/${art.slug}`}
                    className="font-bold text-ambercta hover:underline"
                  >
                    Read Article &rarr;
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Write Article Modal */}
      {modalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-navy-dark/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-xl text-navy">Submit / Publish Article</h3>
              <button
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-navy font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handlePublish} className="space-y-3">
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Article Headline"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Author Name"
                  className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
                <input
                  required
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Role / Organization"
                  className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={artCategory}
                  onChange={(e) => setArtCategory(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  {CATEGORIES.filter((c) => c !== "All").map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <select
                  value={linkedChapter}
                  onChange={(e) => setLinkedChapter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  {chapters.map((c) => (
                    <option key={c.num} value={c.num}>
                      Ch {String(c.num).padStart(2, "0")}: {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                required
                rows={2}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Short summary / excerpt..."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <textarea
                required
                rows={5}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Full article body..."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 rounded-xl bg-navy hover:bg-navy-light text-white font-semibold text-sm cursor-pointer disabled:opacity-50"
              >
                {submitting ? "Publishing..." : "Publish Article"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
