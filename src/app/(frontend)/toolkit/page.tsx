import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/payload";
import { ToolkitClient } from "@/components/ToolkitClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Claims Substantiation & Disclaimer Toolkit",
  description:
    "Audit campaigns with ASCI & CCPA's 10-point substantiation checklist and calculate disclaimer hold durations.",
};

export default async function ToolkitPage() {
  const settings = await getSiteSettings();
  return (
    <ToolkitClient
      checklistItems={settings.checklistItems || []}
      technicalMinimums={settings.technicalMinimums || []}
    />
  );
}
