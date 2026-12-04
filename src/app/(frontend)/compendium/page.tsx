import { redirect } from "next/navigation";
import { getAllChapters } from "@/lib/payload";

export const dynamic = "force-dynamic";

export default async function CompendiumIndexPage() {
  const chapters = await getAllChapters();
  if (chapters.length > 0) {
    redirect(`/compendium/${chapters[0].slug}`);
  }
  return (
    <div className="max-w-4xl mx-auto p-8 text-center text-slate-600">
      No chapters found. Add chapters in the{" "}
      <a href="/admin" className="text-ambercta underline">
        CMS Admin Dashboard
      </a>
      .
    </div>
  );
}
