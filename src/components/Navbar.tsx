"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export interface SearchableItem {
  type: "chapter" | "caselaw" | "article";
  title: string;
  subtitle: string;
  href: string;
  searchText: string;
}

export function Navbar({
  searchItems,
  siteTitle,
  siteSubtitle,
}: {
  searchItems: SearchableItem[];
  siteTitle?: string | null;
  siteSubtitle?: string | null;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navLinks = [
    { href: "/", label: "Overview", match: (p: string) => p === "/" },
    { href: "/compendium", label: "Compendium", match: (p: string) => p.startsWith("/compendium") },
    { href: "/case-laws", label: "Case Law Tracker", match: (p: string) => p.startsWith("/case-laws") },
    { href: "/articles", label: "Blogs & Articles", match: (p: string) => p.startsWith("/articles") },
    { href: "/stakeholders", label: "Stakeholder Hub", match: (p: string) => p.startsWith("/stakeholders") },
    { href: "/toolkit", label: "Compliance Toolkit", match: (p: string) => p.startsWith("/toolkit") },
  ];

  const q = query.trim().toLowerCase();
  const hits = q
    ? searchItems.filter((item) => item.searchText.toLowerCase().includes(q)).slice(0, 15)
    : [];

  return (
    <>
      <header className="sticky top-0 z-40 bg-navy text-white shadow-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2 xl:gap-4">
            {/* Brand Logo */}
            <Link href="/" className="flex items-center gap-2.5 text-left group focus:outline-none shrink-0">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-ambercta to-orange-700 flex items-center justify-center shadow-inner shrink-0">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
                  />
                </svg>
              </div>
              <div className="leading-tight whitespace-nowrap">
                <div className="font-serif font-bold text-sm sm:text-base xl:text-lg tracking-tight text-white group-hover:text-amber-300 transition-colors">
                  {siteTitle || "The AdLaw Compendium"}
                </div>
                <div className="text-[10px] uppercase tracking-widest text-slate-300 font-medium">
                  {siteSubtitle || "ASCI × Khaitan & Co · Digital Edition"}
                </div>
              </div>
            </Link>

            {/* Desktop Main Tabs */}
            <nav className="hidden lg:flex items-center space-x-0.5 xl:space-x-1 h-full">
              {navLinks.map((link) => {
                const active = link.match(pathname);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`h-full flex items-center px-2 xl:px-3 text-xs xl:text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                      active
                        ? "text-ambercta border-ambercta"
                        : "text-slate-200 hover:text-white border-transparent"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Global Search Button (Cmd+K) & Mobile Menu Toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-slate-200 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs border border-white/15 transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <svg className="w-4 h-4 text-slate-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
                </svg>
                <span className="hidden sm:inline xl:hidden">Search...</span>
                <span className="hidden xl:inline">Search laws, cases...</span>
                <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-semibold bg-navy-dark text-slate-300 rounded border border-white/20">
                  ⌘K
                </kbd>
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10 focus:outline-none"
                aria-label="Toggle Menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-navy-light border-t border-white/10 px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Global Search Modal (Cmd+K) */}
      {searchOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
          className="fixed inset-0 z-50 bg-navy-dark/70 backdrop-blur-sm flex items-start justify-center pt-16 px-4"
        >
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden border border-slate-200">
            <div className="p-4 border-b border-slate-200 flex items-center gap-3">
              <svg className="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
              </svg>
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search across all 22 chapters, statutes (PROGA, SGI, CCPA), case laws, and articles..."
                className="w-full text-sm text-navy focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-xs px-2 py-1 rounded bg-slate-100 text-slate-500 hover:bg-slate-200"
              >
                ESC
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto p-3 space-y-2">
              {!q && (
                <div className="text-xs text-slate-500 p-4 text-center">
                  Type keywords like &ldquo;PROGA&rdquo;, &ldquo;SGI&rdquo;, &ldquo;Dark Patterns&rdquo;, &ldquo;Surrogate&rdquo;, or &ldquo;Influencer&rdquo;...
                </div>
              )}
              {q && hits.length === 0 && (
                <div className="text-xs text-slate-500 p-4 text-center">
                  No matching chapters, cases, or articles found for &ldquo;{query}&rdquo;.
                </div>
              )}
              {hits.map((hit, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSearchOpen(false);
                    setQuery("");
                    router.push(hit.href);
                  }}
                  className="w-full text-left p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-semibold text-navy">{hit.title}</div>
                    <div className="text-xs text-slate-500 line-clamp-1 mt-0.5">{hit.subtitle}</div>
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full shrink-0 ${
                      hit.type === "chapter"
                        ? "bg-navy text-white"
                        : hit.type === "caselaw"
                        ? "bg-ambercta-soft text-ambercta"
                        : "bg-teal-soft text-teal"
                    }`}
                  >
                    {hit.type === "chapter" ? "Chapter" : hit.type === "caselaw" ? "Case Law" : "Article"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
