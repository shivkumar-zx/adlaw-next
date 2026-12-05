import Link from "next/link";
import { getAllChapters, getSiteSettings } from "@/lib/payload";
import { ArchitectureAndForewords } from "@/components/ArchitectureSection";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, chapters] = await Promise.all([
    getSiteSettings(),
    getAllChapters(),
  ]);

  const pulseItems = settings.pulseItems || [];
  const metrics = settings.metrics || [];
  const firstChapterSlug = chapters[0]?.slug || "";

  return (
    <section className="fade-in">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-navy via-navy-light to-[#113946] text-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-wide text-amber-300">
                <span className="w-2 h-2 rounded-full bg-ambercta animate-pulse" />
                {settings.heroBadge}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold leading-tight text-white">
                {settings.heroTitle}
              </h1>
              <p className="text-lg sm:text-xl text-teal-100 font-medium italic font-serif">
                {settings.heroQuote}
              </p>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                {settings.heroDescription}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={firstChapterSlug ? `/compendium/${firstChapterSlug}` : "/compendium"}
                  className="px-5 py-3 rounded-xl bg-ambercta hover:bg-ambercta-hover text-white font-semibold text-sm shadow-lg shadow-ambercta/25 transition-all flex items-center gap-2"
                >
                  <span>Explore 22 Chapters</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link
                  href="/toolkit"
                  className="px-5 py-3 rounded-xl bg-teal hover:bg-teal-light text-white font-semibold text-sm shadow-md transition-all"
                >
                  Launch Compliance Toolkit
                </Link>
                <Link
                  href="/case-laws?add=1"
                  className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition-all"
                >
                  + Log a Case Law Update
                </Link>
              </div>
            </div>

            {/* Right Editorial Card */}
            <div className="lg:col-span-4 bg-white/5 backdrop-blur-sm border border-white/15 rounded-2xl p-6 space-y-4">
              <div className="text-xs uppercase tracking-widest text-amber-300 font-bold">
                2026 Regulatory Pulse
              </div>
              <ul className="space-y-3 text-sm text-slate-200">
                {pulseItems.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
                        item.dotColor === "teal"
                          ? "bg-teal-light"
                          : item.dotColor === "sky"
                          ? "bg-sky-400"
                          : "bg-ambercta"
                      }`}
                    />
                    <span>
                      <strong className="text-white">{item.highlight}</strong> {item.summary}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/case-laws"
                className="w-full py-2 text-xs font-semibold text-amber-300 hover:text-amber-200 border-t border-white/10 pt-3 text-left flex items-center justify-between"
              >
                <span>View All Tracked Precedents &amp; Orders</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Key 2026 Metrics Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80 hover:shadow-md transition-shadow"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {m.label}
              </div>
              <div
                className={`mt-2 text-2xl sm:text-3xl font-serif font-bold ${
                  m.accent ? "text-ambercta" : "text-navy"
                }`}
              >
                {m.value}
              </div>
              <div className="mt-1 text-xs font-medium text-teal">{m.subtext}</div>
            </div>
          ))}
        </div>
      </div>

      <ArchitectureAndForewords
        chapters={chapters.map((c) => ({ num: c.num, slug: c.slug, title: c.title }))}
        layers={settings.architectureLayers || []}
        forewords={settings.forewords || []}
      />
    </section>
  );
}
