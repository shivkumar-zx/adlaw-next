"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { ArchitectureLayerSetting, ForewordSetting } from "@/lib/types";

interface ChapterLite {
  num: number;
  slug: string;
  title: string;
}

export function ArchitectureAndForewords({
  chapters,
  layers,
  forewords,
}: {
  chapters: ChapterLite[];
  layers: ArchitectureLayerSetting[];
  forewords: ForewordSetting[];
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [forewordIdx, setForewordIdx] = useState<number | null>(null);

  const activeLayer = layers[selectedIdx] || layers[0];
  const activeForeword = forewordIdx !== null ? forewords[forewordIdx] : null;

  const layerStyles = [
    {
      active: "border-ambercta bg-ambercta-soft/60",
      idle: "border-slate-200 bg-white hover:border-ambercta",
      badgeBg: "bg-ambercta text-white",
      tagBg: "bg-white border-ambercta/20",
    },
    {
      active: "border-teal bg-teal-soft/60",
      idle: "border-slate-200 bg-white hover:border-teal",
      badgeBg: "bg-teal text-white",
      tagBg: "bg-slate-50 border-slate-200",
    },
    {
      active: "border-navy bg-slate-100",
      idle: "border-slate-200 bg-white hover:border-navy",
      badgeBg: "bg-navy text-white",
      tagBg: "bg-slate-50 border-slate-200",
    },
  ];

  const activeChapterNums: number[] = Array.isArray(activeLayer?.chapterNumbers)
    ? activeLayer.chapterNumbers
    : [];

  return (
    <>
      {/* Interactive 3-Layer Regulatory Architecture Diagram */}
      {layers.length > 0 && activeLayer && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-teal">
              Multi-Layered Compliance Model
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy mt-1">
              Interactive 3-Layer Regulatory Architecture
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">
              In India, a single advertisement (e.g., a <em>misleading health drink ad on social media</em>) simultaneously triggers sector-specific, medium-specific, and horizontal laws. Click any layer below to inspect how these frameworks overlap.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-3">
              {layers.map((layer, idx) => {
                const st = layerStyles[idx % layerStyles.length];
                const isSelected = selectedIdx === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full text-left p-5 rounded-2xl border-2 transition-all shadow-sm hover:shadow cursor-pointer ${
                      isSelected ? st.active : st.idle
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-8 h-8 rounded-lg ${st.badgeBg} font-bold text-sm flex items-center justify-center`}
                        >
                          {layer.layerNumber}
                        </span>
                        <div>
                          <div className="font-serif font-bold text-lg text-navy">
                            {layer.title}
                          </div>
                          <div className="text-xs text-slate-600">{layer.subtitle}</div>
                        </div>
                      </div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${st.badgeBg}`}>
                        {layer.chapterRangeBadge}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {(layer.tags || []).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium text-navy border ${st.tagBg}`}
                        >
                          {tag.label}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Detail Panel */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <span className="inline-block px-2.5 py-1 rounded-full bg-teal-soft text-teal text-xs font-bold uppercase tracking-wider">
                {activeLayer.badgeLabel}
              </span>
              <h3 className="font-serif font-bold text-xl text-navy">{activeLayer.detailTitle}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activeLayer.detailDescription}
              </p>
              <div className="bg-ambercta-soft border border-ambercta/20 rounded-xl p-3.5 text-xs text-navy">
                {activeLayer.exampleTrigger}
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Jump to Chapters in This Layer
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeChapterNums.map((num) => {
                    const ch = chapters.find((c) => c.num === num);
                    if (!ch) return null;
                    return (
                      <Link
                        key={num}
                        href={`/compendium/${ch.slug}`}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-navy hover:text-white text-xs font-semibold text-navy transition-colors"
                      >
                        Ch {String(num).padStart(2, "0")}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Forewords Section */}
      {forewords.length > 0 && (
        <div className="bg-white border-t border-slate-200 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-teal">
                Leadership Perspectives
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy mt-1">Forewords</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {forewords.map((fw, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={`w-12 h-12 rounded-full ${
                          fw.accentColor === "teal" ? "bg-teal" : "bg-navy"
                        } text-white font-serif font-bold text-lg flex items-center justify-center shrink-0`}
                      >
                        {fw.initials}
                      </div>
                      <div>
                        <div className="font-serif font-bold text-lg text-navy">{fw.name}</div>
                        <div className="text-xs font-medium text-teal">{fw.role}</div>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{fw.quote}</p>
                  </div>
                  <button
                    onClick={() => setForewordIdx(idx)}
                    className="mt-4 inline-flex items-center text-xs font-bold text-ambercta hover:text-ambercta-hover cursor-pointer"
                  >
                    Read Full Foreword &rarr;
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Foreword Modal */}
      {activeForeword && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setForewordIdx(null);
          }}
          className="fixed inset-0 z-50 bg-navy-dark/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-full ${
                    activeForeword.accentColor === "teal" ? "bg-teal" : "bg-navy"
                  } text-white font-serif font-bold flex items-center justify-center`}
                >
                  {activeForeword.initials}
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-navy">{activeForeword.name}</h3>
                  <p className="text-xs text-teal font-medium">{activeForeword.role}</p>
                </div>
              </div>
              <button
                onClick={() => setForewordIdx(null)}
                className="text-slate-400 hover:text-navy text-lg font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              {(activeForeword.fullParagraphs || []).map((p, i) => (
                <p key={i}>{p.text}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
