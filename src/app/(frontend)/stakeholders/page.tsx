import type { Metadata } from "next";
import {
  getAllChapters,
  getForumThreads,
  getPollOptions,
  getSiteSettings,
  getTeamMembers,
} from "@/lib/payload";
import { StakeholderHubClient } from "@/components/StakeholderHubClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Stakeholder Interaction Hub",
  description:
    "Peer Q&A forum, live 2026 compliance polls, and Edition 2.0 feedback for Indian advertising professionals.",
};

export default async function StakeholdersPage() {
  const [threads, poll, chapters, teamMembers, settings] = await Promise.all([
    getForumThreads(),
    getPollOptions(),
    getAllChapters(),
    getTeamMembers(),
    getSiteSettings(),
  ]);

  return (
    <StakeholderHubClient
      initialThreads={threads}
      initialPoll={poll}
      chapters={chapters.map((c) => ({ num: c.num, slug: c.slug, title: c.title }))}
      teamMembers={teamMembers}
      directoryContributors={
        settings.directoryContributors ||
        "Prarthna Nachappa · Aman Nayar · Ranjul Malik · Jay Shah · Vishal Gupta"
      }
      directoryOffices={
        settings.directoryOffices ||
        "Offices: Ahmedabad · Bengaluru · Chennai · Delhi-NCR · Kolkata · Mumbai · Pune · Singapore"
      }
      pollQuestion={
        settings.pollQuestion ||
        "Which regulatory area creates the biggest compliance friction in 2026?"
      }
    />
  );
}
