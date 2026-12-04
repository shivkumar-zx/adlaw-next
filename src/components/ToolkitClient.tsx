"use client";

import React, { useState } from "react";

const CHECKLIST_ITEMS = [
  { id: 1, title: "1. Classification of Claim (Fact vs. Puffery)", desc: "Identify consumer takeaway; treat all objectively ascertainable performance, price, or efficacy claims as requiring substantiation." },
  { id: 2, title: "2. Prepare Evidence Prior to Publication", desc: "Ensure supporting data exists BEFORE launch and matches exact product version, geography, and usage conditions." },
  { id: 3, title: "3. Check Evidence Fit & Quality", desc: "Verify data is current, comparable, and statistically robust; avoid broad claims from weak or outdated studies." },
  { id: 4, title: "4. Superlatives, Comparative & Ranking Claims", desc: 'For "Best", "No.1", or "Fastest", define comparator set, benchmark methodology, data period, and territory.' },
  { id: 5, title: "5. Scientific Claims Validation", desc: "Do not exaggerate scientific validity or present claims as universally accepted where informed scientific opinion is divided." },
  { id: 6, title: "6. Research / Survey Claims Attribution", desc: 'Explicitly mention source and date for "independent research" claims; retain full report and third-party permissions.' },
  { id: 7, title: "7. No Misleading Omissions or Hidden Limits", desc: 'Clearly disclose material limitations (stock, geography, eligibility, exclusions) for "Free", guarantee, or bait offers.' },
  { id: 8, title: "8. Disclaimer Hygiene & Legibility", desc: "Confirm disclaimer does not contradict the main claim; matches language, font, contrast, and AV hold-duration specs." },
  { id: 9, title: "9. Endorsements & Testimonials Due Diligence", desc: "Verify genuine current opinion, disclose material connections, and obtain written consent/verification from endorsers." },
  { id: 10, title: "10. Final Legal-Risk & Substantiation File", desc: "Archive claim matrix, evidence, approvals, scripts, T&Cs, and rapid modify/withdraw protocol for regulatory scrutiny." },
];

function countSyllables(word: string) {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return 0;
  if (w.length <= 3) return 1;
  const cleaned = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "");
  const matches = cleaned.match(/[aeiouy]{1,2}/g);
  return matches ? matches.length : 1;
}

export function ToolkitClient() {
  const [checked, setChecked] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);
  const [medium, setMedium] = useState<"av" | "audio" | "print" | "ooh">("av");
  const [text, setText] = useState(
    "Mutual Fund investments are subject to market risks, read all scheme related documents carefully."
  );

  const toggleItem = (id: number) => {
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const pct = Math.round((checked.length / CHECKLIST_ITEMS.length) * 100);

  const copySummary = async () => {
    const lines = [
      `AdLaw Compendium — Ch 22 Substantiation Readiness: ${pct}% (${checked.length}/10)`,
      ...CHECKLIST_ITEMS.map((i) => `${checked.includes(i.id) ? "[x]" : "[ ]"} ${i.title}`),
    ];
    await navigator.clipboard.writeText(lines.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tokens = text
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const wordCount = tokens.length;
  const syllableCount = tokens.reduce((sum, w) => sum + countSyllables(w), 0);
  const recognition = wordCount <= 9 ? 2 : 3;
  const holdSeconds = wordCount > 0 ? (wordCount / 5 + recognition).toFixed(1) : "0.0";
  const minAudioSeconds = syllableCount > 0 ? (syllableCount / 6).toFixed(1) : "0.0";
  const estLines = Math.max(1, Math.ceil(wordCount / 12));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-teal">
          Chapter 22 &middot; Practical Compliance Workspace
        </span>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-navy mt-1">
          Claims Substantiation &amp; Disclaimer Toolkit
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Audit your upcoming campaign against ASCI &amp; CCPA&apos;s 10-point substantiation checklist and validate disclaimer hold durations and font minimums.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: 10-Point Checklist */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h2 className="font-serif font-bold text-xl text-navy">
                10-Point Claims Substantiation Checklist
              </h2>
              <p className="text-xs text-slate-500">Chapter 22, Part B &mdash; Pre-Release Campaign Audit</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-xs font-semibold text-slate-500">Campaign Readiness</div>
                <div className="text-xl font-bold text-ambercta">{pct}%</div>
              </div>
              <button
                onClick={copySummary}
                className="px-3.5 py-2 rounded-xl bg-navy hover:bg-navy-light text-white text-xs font-semibold transition-all cursor-pointer"
              >
                {copied ? "Copied!" : "Copy Summary"}
              </button>
            </div>
          </div>

          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden my-4">
            <div
              className="h-full bg-gradient-to-r from-ambercta to-teal transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="space-y-2.5">
            {CHECKLIST_ITEMS.map((item) => {
              const isChecked = checked.includes(item.id);
              return (
                <label
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                    isChecked
                      ? "bg-teal-soft/50 border-teal/40"
                      : "bg-slate-50/70 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => {}}
                    className="mt-1 accent-teal h-4 w-4 shrink-0"
                  />
                  <div>
                    <div className="text-sm font-bold text-navy">{item.title}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{item.desc}</div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        {/* Right: Disclaimer Calculator */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5 lg:sticky lg:top-20">
          <div>
            <h2 className="font-serif font-bold text-xl text-navy">
              Disclaimer Hold-Duration &amp; Audio Calculator
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Based on ASCI Guidelines for Disclaimers (Ch 22, Part B)
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Select Advertisement Medium
              </label>
              <select
                value={medium}
                onChange={(e) => setMedium(e.target.value as never)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-teal focus:outline-none"
              >
                <option value="av">Audio-Visual (TV / Digital Video / OTT)</option>
                <option value="audio">Radio / Spoken Audio Disclaimer</option>
                <option value="print">Print (Newspapers / Magazines)</option>
                <option value="ooh">Hoardings / OOH / Point-of-Sale</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Draft Disclaimer Text
              </label>
              <textarea
                rows={4}
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-teal focus:outline-none"
              />
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <div className="text-[11px] text-slate-500 font-semibold">Word Count</div>
                <div className="text-xl font-bold text-navy">{wordCount}</div>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <div className="text-[11px] text-slate-500 font-semibold">Est. Syllables</div>
                <div className="text-xl font-bold text-navy">{syllableCount}</div>
              </div>
            </div>

            {medium === "av" && (
              <div className="bg-ambercta-soft border border-ambercta/20 p-3 rounded-lg text-xs text-navy space-y-1">
                <div className="font-bold text-ambercta">
                  Minimum AV Hold Duration: {holdSeconds} seconds
                </div>
                <div>
                  Formula: ({wordCount} words &divide; 5) + {recognition}s recognition. Est. {estLines} line(s) (max 2 lines per frame, &ge;4s/line).
                </div>
              </div>
            )}

            {medium === "audio" && (
              <div className="bg-teal-soft border border-teal/20 p-3 rounded-lg text-xs text-navy space-y-1">
                <div className="font-bold text-teal">
                  Minimum Spoken Audio Duration: {minAudioSeconds} seconds
                </div>
                <div>
                  ASCI caps spoken speed at 6 syllables/sec at equal volume to the main ad.
                </div>
              </div>
            )}

            {medium === "print" && (
              <div className="bg-white border border-slate-200 p-3 rounded-lg text-xs text-navy">
                Minimum Print Font: &ge;7pt (&le;50 cc), &ge;9pt (&le;100 cc), or &ge;10pt (&gt;100 cc), in the same language &amp; high contrast.
              </div>
            )}

            {medium === "ooh" && (
              <div className="bg-white border border-slate-200 p-3 rounded-lg text-xs text-navy">
                Hoarding / OOH Minimum: At least 2.6% of hoarding height (&ge;100pt for &ge;400 sq ft).
              </div>
            )}
          </div>

          <div className="bg-navy text-white rounded-xl p-4 text-xs space-y-2">
            <div className="font-bold text-amber-300 uppercase tracking-wider">
              ASCI Technical Minimums
            </div>
            <div className="grid grid-cols-2 gap-2 text-slate-200">
              <div>
                <strong>AV Text Height:</strong> SD 14px &middot; HD 26px &middot; 4K 57px
              </div>
              <div>
                <strong>Audio Speed:</strong> Max 6 syllables/sec
              </div>
              <div>
                <strong>Print Font:</strong> &ge;7pt (&le;50cc) &middot; &ge;9pt (&le;100cc) &middot; &ge;10pt (&gt;100cc)
              </div>
              <div>
                <strong>Hoardings:</strong> 2.6% height (&ge;100pt if &ge;400 sq ft)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
