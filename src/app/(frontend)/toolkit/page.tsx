import type { Metadata } from "next";
import { ToolkitClient } from "@/components/ToolkitClient";

export const metadata: Metadata = {
  title: "Claims Substantiation & Disclaimer Toolkit",
  description:
    "Audit campaigns with ASCI & CCPA's 10-point substantiation checklist and calculate disclaimer hold durations.",
};

export default function ToolkitPage() {
  return <ToolkitClient />;
}
