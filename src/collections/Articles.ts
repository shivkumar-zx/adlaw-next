import type { CollectionConfig } from "payload";
import { toSlug } from "../lib/slugify";
import { isAdmin, isStaff } from "../lib/access";

export const Articles: CollectionConfig = {
  slug: "articles",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "author", "publishedDate", "featured"],
    group: "Editorial",
    description:
      "Publish blogs, commentary, and policy briefs. URL Slugs and Publish Date auto-fill if left blank.",
  },
  access: {
    read: () => true,
    create: isStaff,
    update: isStaff,
    delete: isAdmin,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data) return data;
        if (!data.slug && data.title) {
          data.slug = toSlug(String(data.title));
        } else if (data.slug) {
          data.slug = toSlug(String(data.slug));
        }
        if (!data.publishedDate) {
          data.publishedDate = new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          });
        }
        return data;
      },
    ],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      label: "Article Title",
      admin: {
        placeholder: "e.g., Compliance Blueprint for AI Voiceovers in 2026",
      },
    },
    {
      type: "row",
      fields: [
        {
          name: "author",
          type: "text",
          required: true,
          label: "Author Name",
          admin: {
            width: "50%",
            placeholder: "e.g., Ananya Sharma",
          },
        },
        {
          name: "role",
          type: "text",
          required: true,
          label: "Organization / Role",
          admin: {
            width: "50%",
            placeholder: "e.g., Legal Counsel, D2C Brand",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "category",
          type: "select",
          required: true,
          defaultValue: "AI & Tech",
          label: "Category",
          admin: { width: "50%" },
          options: [
            "AI & Tech",
            "Consumer Protection",
            "Sector Deep-Dives",
            "Influencer Economy",
            "Policy Watch",
          ],
        },
        {
          name: "relatedChapter",
          type: "relationship",
          relationTo: "chapters",
          label: "Linked Chapter",
          admin: {
            width: "50%",
            description: "Select the Chapter this article relates to.",
          },
        },
      ],
    },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: false,
      label: "Featured Lead Article (Highlights at top of Blogs)",
    },
    {
      name: "coverImage",
      type: "upload",
      relationTo: "media",
      label: "Cover Image (Optional)",
      admin: {
        description: "Shown at the top of the article page.",
      },
    },
    {
      name: "excerpt",
      type: "textarea",
      required: true,
      label: "Short Excerpt / Summary",
      admin: {
        description: "Short 1–2 sentence preview shown on the Blogs listing card.",
      },
    },
    {
      name: "richBody",
      type: "richText",
      label: "Article Body (Rich Text Editor)",
      admin: {
        description: "Format headings, bold, lists, and links. Overrides Plain Text Body if filled.",
      },
    },
    {
      name: "body",
      type: "textarea",
      label: "Article Body (Plain Text Fallback)",
      admin: {
        placeholder: "Write your analysis, takeaways, and compliance tips...",
        description: "Used if Rich Text Editor above is empty.",
      },
    },
    {
      name: "attachment",
      type: "upload",
      relationTo: "media",
      label: "Downloadable PDF Brief (Optional)",
    },
    {
      type: "row",
      fields: [
        {
          name: "publishedDate",
          type: "text",
          label: "Published Date (Auto-filled)",
          admin: {
            width: "34%",
            placeholder: "e.g., Feb 18, 2026",
          },
        },
        {
          name: "readTime",
          type: "text",
          defaultValue: "4 min read",
          label: "Read Time",
          admin: { width: "33%" },
        },
        {
          name: "likes",
          type: "number",
          defaultValue: 0,
          label: "Likes / Helpful Count",
          admin: { width: "33%" },
        },
      ],
    },
    {
      name: "linkedChapter",
      type: "number",
      label: "Legacy Linked Chapter #",
      admin: {
        condition: (data) => Boolean(data?.linkedChapter),
      },
    },
    {
      name: "comments",
      type: "array",
      label: "Reader Commentary",
      fields: [
        { name: "author", type: "text", required: true },
        { name: "text", type: "textarea", required: true },
      ],
    },
    {
      name: "slug",
      type: "text",
      unique: true,
      label: "URL Slug (Auto-generated)",
      admin: {
        position: "sidebar",
        placeholder: "Auto-generated from title",
        description: "Used in /articles/<slug>. Leave blank to auto-generate.",
      },
    },
    {
      name: "seoTitle",
      type: "text",
      label: "SEO Meta Title",
      admin: { position: "sidebar" },
    },
    {
      name: "seoDescription",
      type: "textarea",
      label: "SEO Meta Description",
      admin: { position: "sidebar" },
    },
  ],
};
