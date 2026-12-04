import type { Metadata } from "next";
import { getAllChapters, getForumThreads, getPollOptions } from "@/lib/payload";
import { StakeholderHubClient } from "@/components/StakeholderHubClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Stakeholder Interaction Hub",
  description:
    "Peer Q&A forum, live 2026 compliance polls, and Edition 2.0 feedback for Indian advertising professionals.",
};

export default async function StakeholdersPage() {
  const [threads, poll, chapters] = await Promise.all([
    getForumThreads(),
    getPollOptions(),
    getAllChapters(),
  ]);

  return (
    <StakeholderHubClient
      initialThreads={threads}
      initialPoll={poll}
      chapters={chapters.map((c) => ({ num: c.num, slug: c.slug, title: c.title }))}
    />
  );
}
