"use client";

import React, { useState } from "react";
import Link from "next/link";

interface ChapterLite {
  num: number;
  slug: string;
  title: string;
}

const ARCH_LAYERS: Record<
  1 | 2 | 3,
  {
    badge: string;
    title: string;
    desc: string;
    trigger: string;
    chapters: number[];
  }
> = {
  1: {
    badge: "Layer 1 · Sector-Specific",
    title: "Product & Industry Verticals",
    desc: "Determines what claims are allowed or banned for your specific product category (e.g., DMRA/FSSAI for health drinks, PROGA 2025 for gaming, SEBI/RBI for BFSI, CCPA for coaching).",
    trigger:
      "Example Trigger: A health drink ad claiming 'cures diabetes' violates DMRA 1954 & FSSAI Claims Regulations immediately.",
    chapters: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
  },
  2: {
    badge: "Layer 2 · Medium-Specific",
    title: "Distribution Channels & Platforms",
    desc: "Governs formatting, disclosures, and platform liability based on where the ad runs—Cable TV Rules (12 min/hr cap), IT Rules & Feb 2026 SGI AI Rules on social media, PCI print rules, or municipal OOH/DOOH permits.",
    trigger:
      "Example Trigger: Running that same health drink ad as an AI-generated Instagram Reel triggers MeitY SGI labelling & metadata mandates.",
    chapters: [3, 4, 5, 6, 7],
  },
  3: {
    badge: "Layer 3 · Horizontal Frameworks",
    title: "General Applicability & Self-Regulation",
    desc: "Applies across every ad regardless of medium or sector: Consumer Protection Act 2019 (CCPA fines up to ₹50L), ASCI Code, DPDPA 2023 (children's data), Celebrity/Influencer rules, Dark Patterns, and IP.",
    trigger:
      "Example Trigger: Using a celebrity endorser without material-connection disclosure or targeting minors triggers CCPA + DPDPA penalties.",
    chapters: [1, 2, 18, 19, 20, 21],
  },
};

const FOREWORDS = {
  manisha: {
    initials: "MK",
    name: "Manisha Kapoor",
    role: "CEO & Secretary General, Advertising Standards Council of India (ASCI)",
    bg: "bg-navy",
    paragraphs: [
      "As boundaries between content, commerce, and communication blur, the responsibility to maintain a fair and transparent marketplace has never been more significant.",
      "Through this living digital compendium developed in partnership with Khaitan & Co, ASCI aims to demystify multi-layered regulatory requirements and highlight practical best practices—empowering brands, agencies, and creators to reduce legal risks and focus on responsible innovation.",
    ],
  },
  tanu: {
    initials: "TB",
    name: "Tanu Banerjee",
    role: "Partner, Technology, Media & Telecom, Khaitan & Co",
    bg: "bg-teal",
    paragraphs: [
      "The legal guardrails governing advertising are no longer a 'back-end' consideration; they are central to brand strategy, consumer trust, and sustainable growth.",
      "Our shared intent with The AdLaw Compendium is to move the needle from reactive legal troubleshooting to a culture of 'compliance by design'—equipping marketing and legal teams with actionable playbooks across all 22 chapters.",
    ],
  },
};

export function ArchitectureAndForewords({ chapters }: { chapters: ChapterLite[] }) {
  const [selectedLayer, setSelectedLayer] = useState<1 | 2 | 3>(1);
  const [forewordModal, setForewordModal] = useState<"manisha" | "tanu" | null>(null);

  const activeLayer = ARCH_LAYERS[selectedLayer];

  return (
    <>
      {/* Interactive 3-Layer Regulatory Architecture Diagram */}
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
            {/* Layer 1 */}
            <button
              onClick={() => setSelectedLayer(1)}
              className={`w-full text-left p-5 rounded-2xl border-2 transition-all shadow-sm hover:shadow cursor-pointer ${
                selectedLayer === 1
                  ? "border-ambercta bg-ambercta-soft/60"
                  : "border-slate-200 bg-white hover:border-ambercta"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-ambercta text-white font-bold text-sm flex items-center justify-center">
                    01
                  </span>
                  <div>
                    <div className="font-serif font-bold text-lg text-navy">
                      Layer 1: Sector-Specific Regulation
                    </div>
                    <div className="text-xs text-slate-600">Product &amp; Industry Verticals</div>
                  </div>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-ambercta text-white">
                  Ch 08 &ndash; 17
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[
                  "Health & Wellness (DMRA/DCA)",
                  "Food & Nutrition (FSSAI)",
                  "BFSI (SEBI/RBI/IRDAI)",
                  "Education & Coaching",
                  "Online Gaming (PROGA)",
                  "Green Claims",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-white text-xs font-medium text-navy border border-ambercta/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </button>

            {/* Layer 2 */}
            <button
              onClick={() => setSelectedLayer(2)}
              className={`w-full text-left p-5 rounded-2xl border-2 transition-all shadow-sm hover:shadow cursor-pointer ${
                selectedLayer === 2
                  ? "border-teal bg-teal-soft/60"
                  : "border-slate-200 bg-white hover:border-teal"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-teal text-white font-bold text-sm flex items-center justify-center">
                    02
                  </span>
                  <div>
                    <div className="font-serif font-bold text-lg text-navy">
                      Layer 2: Medium-Specific Regulation
                    </div>
                    <div className="text-xs text-slate-600">Distribution Channels &amp; Platforms</div>
                  </div>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal text-white">
                  Ch 03 &ndash; 07
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[
                  "Television (Cable TV Rules)",
                  "Social Media (IT Act & SGI 2026)",
                  "Digital Media & OTT",
                  "Print (PCI Norms & ROPA)",
                  "OOH & DOOH Municipal Rules",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-slate-50 text-xs font-medium text-navy border border-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </button>

            {/* Layer 3 */}
            <button
              onClick={() => setSelectedLayer(3)}
              className={`w-full text-left p-5 rounded-2xl border-2 transition-all shadow-sm hover:shadow cursor-pointer ${
                selectedLayer === 3
                  ? "border-navy bg-slate-100"
                  : "border-slate-200 bg-white hover:border-navy"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-navy text-white font-bold text-sm flex items-center justify-center">
                    03
                  </span>
                  <div>
                    <div className="font-serif font-bold text-lg text-navy">
                      Layer 3: Frameworks of General Applicability
                    </div>
                    <div className="text-xs text-slate-600">Horizontal Laws &amp; Self-Regulation</div>
                  </div>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-navy text-white">
                  Ch 01 &ndash; 02, 18 &ndash; 21
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[
                  "Consumer Protection Act 2019 (CCPA)",
                  "ASCI Self-Regulatory Code",
                  "DPDPA 2023 (Data & Children)",
                  "Competition Act 2002",
                  "IP Laws (Copyright & Trademarks)",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-slate-50 text-xs font-medium text-navy border border-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          </div>

          {/* Dynamic Detail Panel */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <span className="inline-block px-2.5 py-1 rounded-full bg-teal-soft text-teal text-xs font-bold uppercase tracking-wider">
              {activeLayer.badge}
            </span>
            <h3 className="font-serif font-bold text-xl text-navy">{activeLayer.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{activeLayer.desc}</p>
            <div className="bg-ambercta-soft border border-ambercta/20 rounded-xl p-3.5 text-xs text-navy">
              {activeLayer.trigger}
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Jump to Chapters in This Layer
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeLayer.chapters.map((num) => {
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

      {/* Forewords Section */}
      <div className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-teal">
              Leadership Perspectives
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy mt-1">Forewords</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-navy text-white font-serif font-bold text-lg flex items-center justify-center shrink-0">
                    MK
                  </div>
                  <div>
                    <div className="font-serif font-bold text-lg text-navy">Manisha Kapoor</div>
                    <div className="text-xs font-medium text-teal">CEO &amp; Secretary General, ASCI</div>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  &ldquo;As boundaries between content, commerce, and communication blur, the responsibility to maintain a fair and transparent marketplace has never been more significant. Through this resource, ASCI aims to demystify regulatory requirements and highlight best practices—empowering brands to reduce legal risks and focus on innovation.&rdquo;
                </p>
              </div>
              <button
                onClick={() => setForewordModal("manisha")}
                className="mt-4 inline-flex items-center text-xs font-bold text-ambercta hover:text-ambercta-hover cursor-pointer"
              >
                Read Full Foreword &rarr;
              </button>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-teal text-white font-serif font-bold text-lg flex items-center justify-center shrink-0">
                    TB
                  </div>
                  <div>
                    <div className="font-serif font-bold text-lg text-navy">Tanu Banerjee</div>
                    <div className="text-xs font-medium text-teal">
                      Partner, Technology, Media &amp; Telecom, Khaitan &amp; Co
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  &ldquo;The legal guardrails governing advertising are no longer a &lsquo;back-end&rsquo; consideration; they are central to brand strategy, consumer trust, and sustainable growth. Our shared intent is to move the needle from reactive legal troubleshooting to a culture of &lsquo;compliance by design&rsquo;.&rdquo;
                </p>
              </div>
              <button
                onClick={() => setForewordModal("tanu")}
                className="mt-4 inline-flex items-center text-xs font-bold text-ambercta hover:text-ambercta-hover cursor-pointer"
              >
                Read Full Foreword &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Foreword Modal */}
      {forewordModal && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setForewordModal(null);
          }}
          className="fixed inset-0 z-50 bg-navy-dark/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-full ${FOREWORDS[forewordModal].bg} text-white font-serif font-bold flex items-center justify-center`}
                >
                  {FOREWORDS[forewordModal].initials}
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-navy">
                    {FOREWORDS[forewordModal].name}
                  </h3>
                  <p className="text-xs text-teal font-medium">{FOREWORDS[forewordModal].role}</p>
                </div>
              </div>
              <button
                onClick={() => setForewordModal(null)}
                className="text-slate-400 hover:text-navy text-lg font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              {FOREWORDS[forewordModal].paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
