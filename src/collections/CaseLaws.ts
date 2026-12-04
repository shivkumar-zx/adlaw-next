import type { CollectionConfig } from "payload";
import { toSlug } from "../lib/slugify";
import { isAdmin, isStaff } from "../lib/access";

export const CaseLaws: CollectionConfig = {
  slug: "case-laws",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "authority", "status", "citation"],
    group: "Compendium Content",
    description:
      "Add Supreme Court, High Court, CCPA, or regulatory orders. URL Slugs auto-generate from the Title if left blank.",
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
        return data;
      },
    ],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      admin: {
        description: "Full case name or regulatory advisory title.",
      },
    },
    {
      name: "slug",
      type: "text",
      unique: true,
      label: "URL Slug (Auto-generated)",
      admin: {
        position: "sidebar",
        placeholder: "Auto-generated from title",
        description: "Used in /case-laws/<slug>. Leave blank to auto-generate.",
      },
    },
    {
      name: "citation",
      type: "text",
      required: true,
      label: "Forum & Year / Citation",
      admin: {
        placeholder: "e.g. Supreme Court, 2026",
      },
    },
    {
      type: "row",
      fields: [
        {
          name: "authority",
          type: "select",
          required: true,
          defaultValue: "CCPA",
          admin: { width: "50%" },
          options: [
            "Supreme Court",
            "High Courts",
            "CCPA",
            "NCDRC/DCDRC",
            "ASCI CCC",
            "SEBI/RBI/FSSAI/MeitY",
          ],
        },
        {
          name: "status",
          type: "select",
          required: true,
          defaultValue: "Regulatory Order",
          admin: { width: "50%" },
          options: [
            "Binding Precedent",
            "Regulatory Order",
            "Advisory",
            "Under Appeal",
          ],
        },
      ],
    },
    {
      name: "linkedChapters",
      type: "relationship",
      relationTo: "chapters",
      hasMany: true,
      label: "Linked Chapters",
      admin: {
        description: "Pick one or more Chapters this case law applies to.",
      },
    },
    {
      name: "chapterNumbers",
      type: "json",
      label: "Legacy Chapter Numbers (Optional)",
      defaultValue: [],
      admin: {
        condition: (data) => Array.isArray(data?.chapterNumbers) && data.chapterNumbers.length > 0,
        description: "Auto-seeded chapter numbers (e.g. [1, 3]). Prefer using Linked Chapters above.",
      },
    },
    {
      name: "penalty",
      type: "text",
      required: true,
      label: "Key Penalty / Direction",
    },
    {
      name: "holding",
      type: "textarea",
      required: true,
      label: "Core Legal Holding",
    },
    {
      name: "notes",
      type: "textarea",
      label: "Practical Notes",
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
