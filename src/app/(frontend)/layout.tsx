import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar, type SearchableItem } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  getAllArticles,
  getAllCaseLaws,
  getAllChapters,
  getSiteSettings,
} from "@/lib/payload";
import type { MediaDoc } from "@/lib/types";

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

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const ogMedia =
    settings.ogImage && typeof settings.ogImage === "object"
      ? (settings.ogImage as MediaDoc)
      : null;

  return {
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
      ...(ogMedia?.url ? { images: [{ url: ogMedia.url }] } : {}),
    },
  };
}

export default async function FrontendLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [chapters, caseLaws, articles, settings] = await Promise.all([
    getAllChapters(),
    getAllCaseLaws(),
    getAllArticles(),
    getSiteSettings(),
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
      searchText: `${a.title} ${a.author} ${a.category} ${a.excerpt} ${a.body || ""}`,
    })),
  ];

  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col antialiased selection:bg-ambercta/20 selection:text-navy">
        <Navbar
          searchItems={searchItems}
          siteTitle={settings.siteTitle}
          siteSubtitle={settings.siteSubtitle}
        />
        <main className="flex-1 w-full">{children}</main>
        <Footer
          disclaimer={settings.footerDisclaimer}
          siteTitle={settings.siteTitle}
        />
      </body>
    </html>
  );
}
