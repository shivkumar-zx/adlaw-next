import Link from "next/link";

export function Footer({
  disclaimer,
  siteTitle,
}: {
  disclaimer?: string | null;
  siteTitle?: string | null;
}) {
  return (
    <footer className="bg-navy-dark text-slate-400 border-t border-white/10 py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <div>
          <span className="text-white font-serif font-bold text-sm">
            {siteTitle || "The AdLaw Compendium"}
          </span>{" "}
          &mdash; Interactive Digital Edition &copy; 2026 ASCI &amp; Khaitan &amp; Co.
        </div>
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-4 max-w-xl">
          <span>
            {disclaimer ||
              "For informational purposes only; does not constitute formal legal advice."}
          </span>
          <Link
            href="/admin"
            className="text-amber-300 hover:text-amber-200 font-semibold underline underline-offset-2"
          >
            CMS Admin Dashboard
          </Link>
        </div>
      </div>
    </footer>
  );
}
