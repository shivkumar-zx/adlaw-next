import type { CollectionConfig } from "payload";
import { toSlug } from "../lib/slugify";
import { isAdmin, isAdminOrEditor } from "../lib/access";

export const Chapters: CollectionConfig = {
  slug: "chapters",
  defaultSort: "num",
  admin: {
    useAsTitle: "displayLabel",
    defaultColumns: ["num", "title", "part", "slug"],
    group: "Compendium Content",
    description:
      "Manage the AdLaw Compendium chapters (Chapters 01–22 are pre-loaded; add 23+ for new chapters). URL Slugs auto-generate from the Title if left blank.",
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    beforeValidate: [
      async ({ data, req, operation }) => {
        if (!data) return data;

        // Auto-assign next available chapter number on create if omitted
        if (operation === "create" && (data.num === undefined || data.num === null || data.num === "")) {
          const latest = await req.payload.find({
            collection: "chapters",
            sort: "-num",
            limit: 1,
          });
          const maxNum = latest.docs[0]?.num ? Number(latest.docs[0].num) : 0;
          data.num = maxNum + 1;
        }

        // Auto-generate or sanitize URL slug
        if (!data.slug && data.title) {
          const prefix = data.num ? `chapter-${String(data.num).padStart(2, "0")}-` : "";
          data.slug = `${prefix}${toSlug(String(data.title))}`;
        } else if (data.slug) {
          data.slug = toSlug(String(data.slug));
        }

        // Compute readable dropdown label showing Part + Chapter Number + Title
        if (data.title) {
          const partText = data.part ? `${data.part} · ` : "";
          const numText =
            data.num !== undefined && data.num !== null && data.num !== ""
              ? `Ch ${String(data.num).padStart(2, "0")} — `
              : "";
          data.displayLabel = `${partText}${numText}${data.title}`;
        }

        return data;
      },
    ],
  },
  fields: [
    {
      name: "displayLabel",
      type: "text",
      admin: {
        hidden: true,
      },
    },
    {
      name: "title",
      type: "text",
      required: true,
      label: "Chapter Title",
      admin: {
        description: "Main heading shown in the sidebar and at the top of the chapter page.",
      },
    },
    {
      type: "row",
      fields: [
        {
          name: "part",
          type: "select",
          required: true,
          defaultValue: "Part I: Foundations",
          label: "Compendium Part (Section)",
          admin: {
            width: "65%",
            description: "Which section of the sidebar this chapter appears under.",
          },
          options: [
            "Part I: Foundations",
            "Part II: Medium-Based Playbooks",
            "Part III: Sector-Wise Regulation",
            "Part IV: Emerging Concerns",
            "Part V: Practical Toolkit",
          ],
        },
        {
          name: "num",
          type: "number",
          label: "Chapter Number",
          admin: {
            width: "35%",
            description: "e.g. 3 for Part I, or leave blank to auto-assign.",
          },
        },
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
        description: "Used in /compendium/<slug>. Leave blank to auto-generate.",
      },
    },
    {
      name: "statutes",
      type: "array",
      label: "Key Statutes & Guidelines",
      admin: {
        description: "Tags shown under the chapter title (e.g. ASCI Code, CPA 2019).",
      },
      fields: [
        {
          name: "name",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "overview",
      type: "textarea",
      required: true,
      admin: {
        description: "Introductory summary shown in the Regulatory Overview section.",
      },
    },
    {
      name: "mandates",
      type: "array",
      label: "Core Legal Mandates",
      admin: {
        description: "Numbered key rules & guardrails listed in the chapter.",
      },
      fields: [
        {
          name: "point",
          type: "textarea",
          required: true,
        },
      ],
    },
    {
      name: "penalties",
      type: "textarea",
      required: true,
      label: "Penalties & Enforcement",
      admin: {
        description: "Fines, jail terms, or regulatory sanctions shown in the orange callout box.",
      },
    },
    {
      name: "illustration",
      type: "textarea",
      required: true,
      label: "Practical Illustration / Precedent",
      admin: {
        description: "Real-world example shown in the teal callout box.",
      },
    },
    {
      type: "row",
      fields: [
        {
          name: "relatedCaseLaws",
          type: "relationship",
          relationTo: "case-laws",
          hasMany: true,
          label: "Linked Case Laws",
          admin: {
            width: "50%",
            description: "Select Case Laws to display under this chapter's Linked Case Laws tab.",
          },
        },
        {
          name: "relatedArticles",
          type: "relationship",
          relationTo: "articles",
          hasMany: true,
          label: "Linked Articles",
          admin: {
            width: "50%",
            description: "Select Articles to display under this chapter's Related Articles tab.",
          },
        },
      ],
    },
    {
      name: "seoTitle",
      type: "text",
      label: "SEO Meta Title",
      admin: {
        position: "sidebar",
        description: "Optional custom title for Google search results.",
      },
    },
    {
      name: "seoDescription",
      type: "textarea",
      label: "SEO Meta Description",
      admin: {
        position: "sidebar",
        description: "Optional 150-char summary for Google search results.",
      },
    },
  ],
};
