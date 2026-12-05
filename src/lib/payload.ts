import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import type {
  ArticleDoc,
  CaseLawDoc,
  ChapterDoc,
  ForumThreadDoc,
  PollOptionDoc,
  SiteSettingsDoc,
  TeamMemberDoc,
} from "./types";

export async function getPayloadClient() {
  return getPayload({ config });
}

export const getAllChapters = cache(async (): Promise<ChapterDoc[]> => {
  const payload = await getPayloadClient();
  const res = await payload.find({
    collection: "chapters",
    sort: "num",
    limit: 100,
  });
  return res.docs as unknown as ChapterDoc[];
});

export async function getChapterBySlug(slug: string): Promise<ChapterDoc | null> {
  const payload = await getPayloadClient();
  const decoded = decodeURIComponent(slug);
  const res = await payload.find({
    collection: "chapters",
    where: { slug: { equals: decoded } },
    limit: 1,
  });
  return (res.docs[0] as unknown as ChapterDoc) || null;
}

export const getAllCaseLaws = cache(async (): Promise<CaseLawDoc[]> => {
  const payload = await getPayloadClient();
  const res = await payload.find({
    collection: "case-laws",
    sort: "-createdAt",
    limit: 200,
  });
  return res.docs as unknown as CaseLawDoc[];
});

export async function getCaseLawBySlug(slug: string): Promise<CaseLawDoc | null> {
  const payload = await getPayloadClient();
  const decoded = decodeURIComponent(slug);
  const res = await payload.find({
    collection: "case-laws",
    where: { slug: { equals: decoded } },
    limit: 1,
  });
  return (res.docs[0] as unknown as CaseLawDoc) || null;
}

export const getAllArticles = cache(async (): Promise<ArticleDoc[]> => {
  const payload = await getPayloadClient();
  const res = await payload.find({
    collection: "articles",
    sort: "-featured,-createdAt",
    limit: 200,
    depth: 1,
  });
  return res.docs as unknown as ArticleDoc[];
});

export async function getArticleBySlug(slug: string): Promise<ArticleDoc | null> {
  const payload = await getPayloadClient();
  const decoded = decodeURIComponent(slug);
  const res = await payload.find({
    collection: "articles",
    where: { slug: { equals: decoded } },
    limit: 1,
    depth: 1,
  });
  return (res.docs[0] as unknown as ArticleDoc) || null;
}

export async function getForumThreads(): Promise<ForumThreadDoc[]> {
  const payload = await getPayloadClient();
  const res = await payload.find({
    collection: "forum-threads",
    where: {
      or: [
        { status: { equals: "published" } },
        { status: { exists: false } },
      ],
    },
    sort: "-createdAt",
    limit: 100,
  });
  return res.docs as unknown as ForumThreadDoc[];
}

export async function getPollOptions(): Promise<PollOptionDoc[]> {
  const payload = await getPayloadClient();
  const res = await payload.find({
    collection: "poll-options",
    sort: "order",
    limit: 20,
  });
  return res.docs as unknown as PollOptionDoc[];
}

export async function getTeamMembers(): Promise<TeamMemberDoc[]> {
  const payload = await getPayloadClient();
  const res = await payload.find({
    collection: "team-members",
    sort: "order",
    limit: 50,
  });
  return res.docs as unknown as TeamMemberDoc[];
}

export const getSiteSettings = cache(async (): Promise<SiteSettingsDoc> => {
  const payload = await getPayloadClient();
  const res = await payload.findGlobal({
    slug: "site-settings",
    depth: 1,
  });
  return res as unknown as SiteSettingsDoc;
});
