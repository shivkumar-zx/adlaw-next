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
        return data;
      },
    ],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      label: "Case Title / Regulatory Order",
      admin: {
        placeholder: "e.g., Indian Medical Association v. Union of India",
      },
    },
    {
      type: "row",
      fields: [
        {
          name: "citation",
          type: "text",
          required: true,
          label: "Citation / Year",
          admin: {
            width: "50%",
            placeholder: "e.g., Supreme Court, 2024",
          },
        },
        {
          name: "authority",
          type: "select",
          required: true,
          defaultValue: "Supreme Court",
          label: "Forum / Authority",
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
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "status",
          type: "select",
          required: true,
          defaultValue: "Binding Precedent",
          label: "Status",
          admin: { width: "50%" },
          options: [
            "Binding Precedent",
            "Regulatory Order",
            "Advisory",
            "Under Appeal",
          ],
        },
        {
          name: "penalty",
          type: "text",
          label: "Penalty / Direction",
          admin: {
            width: "50%",
            placeholder: "e.g., INR 10 Lakh fine / Take-down order",
          },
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
        description: "Pick one or more Chapters this case law applies to (Part · Ch # — Title).",
      },
    },
    {
      name: "holding",
      type: "textarea",
      required: true,
      label: "Key Holding & Compliance Impact",
      admin: {
        placeholder: "Summarize the legal principle and operational impact...",
      },
    },
    {
      name: "notes",
      type: "textarea",
      label: "Editor Notes (Optional)",
      admin: {
        placeholder: "e.g., Updated post-MIB June 2024 directive",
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
