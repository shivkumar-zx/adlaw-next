export interface ChapterDoc {
  id: number | string;
  num: number;
  slug: string;
  part: string;
  title: string;
  statutes?: { name: string }[] | null;
  overview: string;
  mandates?: { point: string }[] | null;
  penalties: string;
  illustration: string;
  relatedCaseLaws?: (number | string | { id: number | string })[] | null;
  relatedArticles?: (number | string | { id: number | string })[] | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
}

export interface CaseLawDoc {
  id: number | string;
  slug: string;
  title: string;
  citation: string;
  authority: string;
  status: string;
  penalty?: string | null;
  holding: string;
  notes?: string | null;
  linkedChapters?: (number | string | { id: number | string })[] | null;
  chapterNumbers?: unknown;
  seoTitle?: string | null;
  seoDescription?: string | null;
}

export interface MediaDoc {
  id: number | string;
  url?: string | null;
  alt?: string | null;
  filename?: string | null;
}

export interface ArticleDoc {
  id: number | string;
  slug: string;
  title: string;
  author: string;
  role: string;
  category: string;
  publishedDate: string;
  readTime?: string | null;
  relatedChapter?: number | string | { id: number | string } | null;
  linkedChapter?: number | null;
  featured?: boolean | null;
  likes?: number | null;
  coverImage?: MediaDoc | number | string | null;
  excerpt: string;
  richBody?: unknown;
  body?: string | null;
  attachment?: MediaDoc | number | string | null;
  comments?: { author: string; text: string }[] | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
}

export interface ForumThreadDoc {
  id: number | string;
  status?: "published" | "pending" | null;
  persona: string;
  author: string;
  chapterNum?: number | null;
  title: string;
  body: string;
  upvotes?: number | null;
  replies?: { author: string; text: string }[] | null;
}

export interface PollOptionDoc {
  id: number | string;
  order?: number | null;
  label: string;
  votes?: number | null;
}

export interface TeamMemberDoc {
  id: number | string;
  order?: number | null;
  name: string;
  organization: string;
  role: string;
  email?: string | null;
  highlight?: boolean | null;
  bioNote?: string | null;
}

export interface ArchitectureLayerSetting {
  layerNumber: string;
  title: string;
  chapterRangeBadge: string;
  subtitle: string;
  badgeLabel: string;
  detailTitle: string;
  detailDescription: string;
  exampleTrigger: string;
  tags?: { label: string }[] | null;
  chapterNumbers?: unknown;
}

export interface ForewordSetting {
  initials: string;
  name: string;
  role: string;
  accentColor?: "navy" | "teal" | null;
  quote: string;
  fullParagraphs?: { text: string }[] | null;
}

export interface ChecklistItemSetting {
  title: string;
  desc: string;
}

export interface TechnicalMinimumSetting {
  label: string;
  value: string;
}

export interface SiteSettingsDoc {
  heroBadge?: string | null;
  heroTitle?: string | null;
  heroQuote?: string | null;
  heroDescription?: string | null;
  pulseItems?: { highlight: string; summary: string; dotColor?: string | null }[] | null;
  metrics?: { label: string; value: string; subtext: string; accent?: boolean | null }[] | null;
  architectureLayers?: ArchitectureLayerSetting[] | null;
  forewords?: ForewordSetting[] | null;
  directoryContributors?: string | null;
  directoryOffices?: string | null;
  checklistItems?: ChecklistItemSetting[] | null;
  technicalMinimums?: TechnicalMinimumSetting[] | null;
  ogImage?: MediaDoc | number | string | null;
  footerDisclaimer?: string | null;
  siteTitle?: string | null;
  siteSubtitle?: string | null;
  pollQuestion?: string | null;
}
