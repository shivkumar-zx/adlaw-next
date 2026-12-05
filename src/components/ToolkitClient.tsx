"use client";

import React, { useState } from "react";
import type { ChecklistItemSetting, TechnicalMinimumSetting } from "@/lib/types";

function countSyllables(word: string) {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return 0;
  if (w.length <= 3) return 1;
  const cleaned = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "");
  const matches = cleaned.match(/[aeiouy]{1,2}/g);
  return matches ? matches.length : 1;
}

export function ToolkitClient({
  checklistItems,
  technicalMinimums,
}: {
  checklistItems: ChecklistItemSetting[];
  technicalMinimums: TechnicalMinimumSetting[];
}) {
  const [checked, setChecked] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);
  const [medium, setMedium] = useState<"av" | "audio" | "print" | "ooh">("av");
  const [text, setText] = useState(
    "Mutual Fund investments are subject to market risks, read all scheme related documents carefully."
  );

  const toggleItem = (idx: number) => {
    setChecked((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]));
  };

  const pct = checklistItems.length
    ? Math.round((checked.length / checklistItems.length) * 100)
    : 0;

  const copySummary = async () => {
    const lines = [
      `AdLaw Compendium — Ch 22 Substantiation Readiness: ${pct}% (${checked.length}/${checklistItems.length})`,
      ...checklistItems.map((item, idx) => `${checked.includes(idx) ? "[x]" : "[ ]"} ${item.title}`),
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
          Audit your upcoming campaign against ASCI &amp; CCPA&apos;s {checklistItems.length}-point substantiation checklist and validate disclaimer hold durations and font minimums.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left: Claims Substantiation Checklist */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h2 className="font-serif font-bold text-xl text-navy">
                {checklistItems.length}-Point Claims Substantiation Checklist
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
            {checklistItems.map((item, idx) => {
              const isChecked = checked.includes(idx);
              return (
                <label
                  key={idx}
                  onClick={() => toggleItem(idx)}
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
                    <div
                      className={`text-sm font-bold ${
                        isChecked ? "text-teal line-through" : "text-navy"
                      }`}
                    >
                      {item.title}
                    </div>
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
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white p-3 rounded-lg border border-slate-200">
                    <div className="text-[11px] text-slate-500 font-semibold">
                      Min On-Screen Hold
                    </div>
                    <div className="text-xl font-bold text-ambercta">{holdSeconds} sec</div>
                    <div className="text-[10px] text-slate-400">
                      ({wordCount}w &divide; 5 + {recognition}s rec.)
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-slate-200">
                    <div className="text-[11px] text-slate-500 font-semibold">
                      Single-Frame Check
                    </div>
                    <div
                      className={`text-sm font-bold mt-1 ${
                        estLines <= 2 ? "text-teal" : "text-ambercta"
                      }`}
                    >
                      {estLines <= 2 ? "Pass (≤2 lines)" : "Warning (>2 lines)"}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Min 4s/line &middot; Max 1/frame
                    </div>
                  </div>
                </div>
                <div className="text-xs text-slate-600">
                  <strong>Required Text Height:</strong> SD 14px &middot; HD 26px &middot; 4K 57px. Must sync with Voice-Over and avoid italics/fade-in.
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
              {technicalMinimums.map((tm, idx) => (
                <div key={idx}>
                  <strong>{tm.label}</strong> {tm.value}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
