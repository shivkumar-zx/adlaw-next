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
    create: () => true,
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
      name: "category",
      type: "select",
      required: true,
      defaultValue: "AI & Tech",
      options: [
        "AI & Tech",
        "Consumer Protection",
        "Sector Deep-Dives",
        "Influencer Economy",
        "Policy Watch",
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "author",
          type: "text",
          required: true,
          admin: { width: "40%" },
        },
        {
          name: "role",
          type: "text",
          required: true,
          label: "Author Role / Firm",
          admin: { width: "40%" },
        },
        {
          name: "readTime",
          type: "text",
          defaultValue: "4 min read",
          admin: { width: "20%" },
        },
      ],
    },
    {
      name: "relatedChapter",
      type: "relationship",
      relationTo: "chapters",
      label: "Linked Chapter",
      admin: {
        description: "Select the Chapter this article relates to.",
      },
    },
    {
      type: "row",
      fields: [
        {
          name: "publishedDate",
          type: "text",
          label: "Published Date (Auto-filled)",
          admin: {
            width: "50%",
            placeholder: "e.g. Feb 18, 2026",
          },
        },
        {
          name: "likes",
          type: "number",
          defaultValue: 0,
          admin: { width: "50%" },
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
        description: "Shown at the top of the article card and article page.",
      },
    },
    {
      name: "excerpt",
      type: "textarea",
      required: true,
      admin: {
        description: "Short 1–2 sentence preview shown on the Blogs listing card.",
      },
    },
    {
      name: "richBody",
      type: "richText",
      label: "Article Content (Rich Text Editor)",
      admin: {
        description: "Format headings, bold, lists, and links. Overrides Plain Text Body if filled.",
      },
    },
    {
      name: "body",
      type: "textarea",
      label: "Plain Text Body (Fallback / Quick Submit)",
      admin: {
        description: "Used for quick submissions or if Rich Text Editor above is empty.",
      },
    },
    {
      name: "attachment",
      type: "upload",
      relationTo: "media",
      label: "Downloadable PDF Brief (Optional)",
    },
    {
      name: "comments",
      type: "array",
      fields: [
        { name: "author", type: "text", required: true },
        { name: "text", type: "textarea", required: true },
      ],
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
