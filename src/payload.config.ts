import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import sharp from "sharp";

import { Users } from "./collections/Users";
import { Media } from "./collections/Media";
import { Chapters } from "./collections/Chapters";
import { CaseLaws } from "./collections/CaseLaws";
import { Articles } from "./collections/Articles";
import { ForumThreads } from "./collections/ForumThreads";
import { PollOptions } from "./collections/PollOptions";
import { FeedbackSubmissions } from "./collections/FeedbackSubmissions";
import { TeamMembers } from "./collections/TeamMembers";
import { SiteSettings } from "./globals/SiteSettings";
import { seedDatabase } from "./seed";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const dbUri =
  process.env.DATABASE_URI ||
  process.env.POSTGRES_URL ||
  process.env.DATABASE_URL ||
  "file:./adlaw.db";
const isPostgres =
  dbUri.startsWith("postgres://") || dbUri.startsWith("postgresql://");

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      beforeDashboard: ["@/components/AdminDashboardOverview#AdminDashboardOverview"],
    },
    meta: {
      titleSuffix: " — The AdLaw Compendium Admin",
    },
  },
  collections: [
    Chapters,
    CaseLaws,
    Articles,
    ForumThreads,
    PollOptions,
    FeedbackSubmissions,
    TeamMembers,
    Media,
    Users,
  ],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "adlaw-compendium-2026-secret",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: isPostgres
    ? postgresAdapter({
        push: true,
        pool: {
          connectionString: dbUri,
        },
      })
    : sqliteAdapter({
        push: true,
        client: {
          url: dbUri,
          authToken: process.env.DATABASE_AUTH_TOKEN,
        },
      }),
  sharp,
  onInit: async (payload) => {
    await seedDatabase(payload);
  },
});
