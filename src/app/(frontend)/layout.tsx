import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar, type SearchableItem } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getAllArticles, getAllCaseLaws, getAllChapters } from "@/lib/payload";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: {
    default: "The AdLaw Compendium — Interactive Digital Edition | ASCI & Khaitan & Co",
    template: "%s | The AdLaw Compendium",
  },
  description:
    "India's authoritative advertising law platform developed by ASCI and Khaitan & Co. Explore 22 regulatory chapters, case laws, policy briefs, and compliance toolkits.",
  openGraph: {
    title: "The AdLaw Compendium — ASCI & Khaitan & Co",
    description:
      "Bridging Creative Ambition and Compliance by Design across 22 Indian advertising law playbooks.",
    type: "website",
  },
};

export const dynamic = "force-dynamic";

export default async function FrontendLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [chapters, caseLaws, articles] = await Promise.all([
    getAllChapters(),
    getAllCaseLaws(),
    getAllArticles(),
  ]);

  const searchItems: SearchableItem[] = [
    ...chapters.map((c) => ({
      type: "chapter" as const,
      title: `Ch ${String(c.num).padStart(2, "0")}: ${c.title}`,
      subtitle: c.overview,
      href: `/compendium/${c.slug}`,
      searchText: `${c.title} ${c.overview} ${c.part} ${(c.statutes || []).map((s) => s.name).join(" ")}`,
    })),
    ...caseLaws.map((cl) => ({
      type: "caselaw" as const,
      title: cl.title,
      subtitle: `${cl.citation} · ${cl.holding}`,
      href: `/case-laws/${cl.slug}`,
      searchText: `${cl.title} ${cl.citation} ${cl.holding} ${cl.penalty} ${cl.authority}`,
    })),
    ...articles.map((a) => ({
      type: "article" as const,
      title: a.title,
      subtitle: `${a.author} · ${a.excerpt}`,
      href: `/articles/${a.slug}`,
      searchText: `${a.title} ${a.author} ${a.category} ${a.excerpt} ${a.body}`,
    })),
  ];

  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col antialiased selection:bg-ambercta/20 selection:text-navy">
        <Navbar searchItems={searchItems} />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
