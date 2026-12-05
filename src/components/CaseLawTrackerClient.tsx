"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface CaseLawDoc {
  id: number | string;
  slug: string;
  title: string;
  citation: string;
  authority: string;
  status: string;
  penalty: string;
  holding: string;
  notes?: string | null;
  chapterNumbers?: unknown;
}

interface ChapterLite {
  num: number;
  slug: string;
  title: string;
}

export function CaseLawTrackerClient({
  initialCases,
  chapters,
}: {
  initialCases: CaseLawDoc[];
  chapters: ChapterLite[];
}) {
  const router = useRouter();
  const [cases, setCases] = useState<CaseLawDoc[]>(initialCases);
  const [search, setSearch] = useState("");
  const [filterChapter, setFilterChapter] = useState("");
  const [filterAuthority, setFilterAuthority] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.search.includes("add=1")) {
      setModalOpen(true);
    }
  }, []);

  // New Case Form
  const [title, setTitle] = useState("");
  const [citation, setCitation] = useState("");
  const [authority, setAuthority] = useState("Supreme Court");
  const [status, setStatus] = useState("Regulatory Order");
  const [chapterNum, setChapterNum] = useState("1");
  const [penalty, setPenalty] = useState("");
  const [holding, setHolding] = useState("");
  const [notes, setNotes] = useState("");

  const q = search.trim().toLowerCase();
  const filtered = cases.filter((cl) => {
    const nums = Array.isArray(cl.chapterNumbers) ? cl.chapterNumbers : [];
    if (filterChapter && !nums.includes(Number(filterChapter))) return false;
    if (filterAuthority && cl.authority !== filterAuthority) return false;
    if (filterStatus && cl.status !== filterStatus) return false;
    if (
      q &&
      !(
        cl.title.toLowerCase().includes(q) ||
        cl.holding.toLowerCase().includes(q) ||
        cl.penalty.toLowerCase().includes(q) ||
        cl.citation.toLowerCase().includes(q)
      )
    ) {
      return false;
    }
    return true;
  });

  async function handleAddCase(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const slug = `${title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")}-${Date.now().toString().slice(-4)}`;

      const res = await fetch("/api/case-laws", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug,
          citation,
          authority,
          status,
          chapterNumbers: [Number(chapterNum)],
          penalty,
          holding,
          notes,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setCases([data.doc, ...cases]);
        setModalOpen(false);
        setTitle("");
        setCitation("");
        setPenalty("");
        setHolding("");
        setNotes("");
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
            Living Jurisprudence &amp; Advisories
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-navy mt-1">
            Case Law &amp; Regulatory Update Tracker
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Track Supreme Court precedents, High Court orders, CCPA penalties, and statutory advisories linked directly to each chapter.
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-ambercta hover:bg-ambercta-hover text-white font-semibold text-sm shadow-sm transition-all shrink-0 cursor-pointer"
        >
          + Add Case Law / Update
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search case title, holding, penalty..."
          className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal"
        />
        <select
          value={filterChapter}
          onChange={(e) => setFilterChapter(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal"
        >
          <option value="">All Chapters (01&ndash;22)</option>
          {chapters.map((c) => (
            <option key={c.num} value={c.num}>
              Ch {String(c.num).padStart(2, "0")}: {c.title}
            </option>
          ))}
        </select>
        <select
          value={filterAuthority}
          onChange={(e) => setFilterAuthority(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal"
        >
          <option value="">All Forums / Authorities</option>
          <option value="Supreme Court">Supreme Court</option>
          <option value="High Courts">High Courts</option>
          <option value="CCPA">CCPA</option>
          <option value="NCDRC/DCDRC">NCDRC / DCDRC</option>
          <option value="ASCI CCC">ASCI CCC</option>
          <option value="SEBI/RBI/FSSAI/MeitY">SEBI / RBI / FSSAI / MeitY</option>
        </select>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal"
        >
          <option value="">All Statuses</option>
          <option value="Binding Precedent">Binding Precedent</option>
          <option value="Regulatory Order">Regulatory Order</option>
          <option value="Advisory">Advisory / Notification</option>
          <option value="Under Appeal">Under Appeal</option>
        </select>
      </div>

      {/* Case Law Cards */}
      <div className="grid gap-4">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
            No case laws match your current filters.
          </div>
        ) : (
          filtered.map((cl) => {
            const nums: number[] = Array.isArray(cl.chapterNumbers) ? cl.chapterNumbers : [];
            return (
              <div
                key={cl.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-navy text-white text-xs font-bold">
                      {cl.authority}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-ambercta-soft text-ambercta text-xs font-semibold">
                      {cl.status}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">{cl.citation}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {nums.map((n) => {
                      const ch = chapters.find((c) => c.num === n);
                      if (!ch) return null;
                      return (
                        <Link
                          key={n}
                          href={`/compendium/${ch.slug}`}
                          className="px-2 py-0.5 rounded bg-teal-soft text-teal text-xs font-semibold hover:bg-teal hover:text-white transition-colors"
                        >
                          Ch {String(n).padStart(2, "0")}
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <Link href={`/case-laws/${cl.slug}`} className="block group">
                  <h2 className="font-serif font-bold text-lg sm:text-xl text-navy group-hover:text-ambercta transition-colors">
                    {cl.title}
                  </h2>
                </Link>

                <p className="text-sm text-slate-700 leading-relaxed">{cl.holding}</p>

                {cl.penalty && (
                  <div className="text-xs font-semibold text-ambercta bg-ambercta-soft px-3 py-1.5 rounded-lg inline-block">
                    Order / Impact: {cl.penalty}
                  </div>
                )}

                {cl.notes && (
                  <div className="text-xs text-slate-500 italic">Editor Note: {cl.notes}</div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                  <span className="text-[11px] font-semibold text-slate-400">
                    Click title or link to view full precedent
                  </span>
                  <Link
                    href={`/case-laws/${cl.slug}`}
                    className="font-bold text-teal hover:underline shrink-0"
                  >
                    Read Full Precedent &rarr;
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Case Modal */}
      {modalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-navy-dark/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-xl text-navy">
                Add Case Law / Regulatory Update
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-navy font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleAddCase} className="space-y-3">
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Case Title (e.g. CCPA v. XYZ Brand)"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  value={citation}
                  onChange={(e) => setCitation(e.target.value)}
                  placeholder="Citation / Date (e.g. CCPA, 2026)"
                  className="px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
                <select
                  value={authority}
                  onChange={(e) => setAuthority(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  <option value="Supreme Court">Supreme Court</option>
                  <option value="High Courts">High Courts</option>
                  <option value="CCPA">CCPA</option>
                  <option value="NCDRC/DCDRC">NCDRC / DCDRC</option>
                  <option value="ASCI CCC">ASCI CCC</option>
                  <option value="SEBI/RBI/FSSAI/MeitY">SEBI / RBI / FSSAI / MeitY</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  <option value="Binding Precedent">Binding Precedent</option>
                  <option value="Regulatory Order">Regulatory Order</option>
                  <option value="Advisory">Advisory</option>
                  <option value="Under Appeal">Under Appeal</option>
                </select>
                <select
                  value={chapterNum}
                  onChange={(e) => setChapterNum(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  {chapters.map((c) => (
                    <option key={c.num} value={c.num}>
                      Ch {String(c.num).padStart(2, "0")}: {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <input
                required
                value={penalty}
                onChange={(e) => setPenalty(e.target.value)}
                placeholder="Key Penalty / Direction"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <textarea
                required
                rows={3}
                value={holding}
                onChange={(e) => setHolding(e.target.value)}
                placeholder="Core Legal Holding..."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Practical Notes (optional)"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 rounded-xl bg-ambercta hover:bg-ambercta-hover text-white font-semibold text-sm cursor-pointer disabled:opacity-50"
              >
                {submitting ? "Saving to Database..." : "Publish Case Law"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
