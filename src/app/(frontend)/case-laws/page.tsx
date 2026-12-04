import type { Metadata } from "next";
import { getAllCaseLaws, getAllChapters } from "@/lib/payload";
import { CaseLawTrackerClient } from "@/components/CaseLawTrackerClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Case Law & Regulatory Update Tracker",
  description:
    "Track Supreme Court precedents, High Court orders, CCPA penalties, and statutory advisories on Indian advertising law.",
};

export default async function CaseLawsPage() {
  const [caseLaws, chapters] = await Promise.all([
    getAllCaseLaws(),
    getAllChapters(),
  ]);

  return (
    <CaseLawTrackerClient
      initialCases={caseLaws}
      chapters={chapters.map((c) => ({ num: c.num, slug: c.slug, title: c.title }))}
    />
  );
}
