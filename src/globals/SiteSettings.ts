import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "../lib/access";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Site & Homepage Settings",
  admin: {
    group: "System",
    description:
      "Edit Homepage Hero, 2026 Regulatory Pulse, Key Metrics, 3-Layer Architecture, Forewords, Directory Footer, and Compliance Toolkit Checklist.",
  },
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Hero & Metrics",
          fields: [
            {
              name: "heroBadge",
              type: "text",
              defaultValue: "INDIA'S AUTHORITATIVE ADVERTISING LAW PLATFORM · 2026 EDITION",
            },
            {
              name: "heroTitle",
              type: "text",
              defaultValue: "The AdLaw Compendium",
            },
            {
              name: "heroQuote",
              type: "text",
              defaultValue: "“Bridging Creative Ambition and Compliance by Design”",
            },
            {
              name: "heroDescription",
              type: "textarea",
              defaultValue:
                "Developed collaboratively by the Advertising Standards Council of India (ASCI) and Khaitan & Co, this living digital compendium consolidates India's multi-layered advertising statutes, sectoral codes, judicial precedents, and practical compliance toolkits into one interactive workspace.",
            },
            {
              name: "pulseItems",
              type: "array",
              label: "2026 Regulatory Pulse Items",
              fields: [
                { name: "highlight", type: "text", required: true },
                { name: "summary", type: "text", required: true },
                {
                  name: "dotColor",
                  type: "select",
                  defaultValue: "amber",
                  options: [
                    { label: "Amber", value: "amber" },
                    { label: "Teal", value: "teal" },
                    { label: "Sky", value: "sky" },
                  ],
                },
              ],
            },
            {
              name: "metrics",
              type: "array",
              label: "Key 2026 Metrics Cards",
              fields: [
                { name: "label", type: "text", required: true },
                { name: "value", type: "text", required: true },
                { name: "subtext", type: "text", required: true },
                { name: "accent", type: "checkbox", defaultValue: false },
              ],
            },
          ],
        },
        {
          label: "3-Layer Architecture",
          fields: [
            {
              name: "architectureLayers",
              type: "array",
              label: "Interactive 3-Layer Regulatory Architecture Cards",
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "layerNumber", type: "text", required: true, admin: { width: "20%" } },
                    { name: "title", type: "text", required: true, admin: { width: "50%" } },
                    { name: "chapterRangeBadge", type: "text", required: true, admin: { width: "30%" } },
                  ],
                },
                { name: "subtitle", type: "text", required: true },
                { name: "badgeLabel", type: "text", required: true },
                { name: "detailTitle", type: "text", required: true },
                { name: "detailDescription", type: "textarea", required: true },
                { name: "exampleTrigger", type: "textarea", required: true },
                {
                  name: "tags",
                  type: "array",
                  label: "Topic Pills",
                  fields: [{ name: "label", type: "text", required: true }],
                },
                {
                  name: "chapterNumbers",
                  type: "json",
                  label: "Linked Chapter Numbers (e.g. [8, 9, 10])",
                  defaultValue: [1],
                },
              ],
            },
          ],
        },
        {
          label: "Forewords",
          fields: [
            {
              name: "forewords",
              type: "array",
              label: "Leadership Forewords",
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "initials", type: "text", required: true, admin: { width: "15%" } },
                    { name: "name", type: "text", required: true, admin: { width: "40%" } },
                    { name: "role", type: "text", required: true, admin: { width: "45%" } },
                  ],
                },
                {
                  name: "accentColor",
                  type: "select",
                  defaultValue: "navy",
                  options: [
                    { label: "Navy", value: "navy" },
                    { label: "Teal", value: "teal" },
                  ],
                },
                { name: "quote", type: "textarea", required: true, label: "Card Preview Quote" },
                {
                  name: "fullParagraphs",
                  type: "array",
                  label: "Full Modal Paragraphs",
                  fields: [{ name: "text", type: "textarea", required: true }],
                },
              ],
            },
          ],
        },
        {
          label: "Directory Footer",
          fields: [
            {
              name: "directoryContributors",
              type: "text",
              defaultValue:
                "Prarthna Nachappa · Aman Nayar · Ranjul Malik · Jay Shah · Vishal Gupta",
              label: "Other Contributors",
            },
            {
              name: "directoryOffices",
              type: "text",
              defaultValue:
                "Offices: Ahmedabad · Bengaluru · Chennai · Delhi-NCR · Kolkata · Mumbai · Pune · Singapore",
              label: "Offices Line",
            },
          ],
        },
        {
          label: "Compliance Toolkit",
          fields: [
            {
              name: "checklistItems",
              type: "array",
              label: "10-Point Claims Substantiation Checklist",
              fields: [
                { name: "title", type: "text", required: true },
                { name: "desc", type: "textarea", required: true, label: "Description" },
              ],
            },
            {
              name: "technicalMinimums",
              type: "array",
              label: "ASCI Technical Minimums Box",
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "label", type: "text", required: true, admin: { width: "35%" } },
                    { name: "value", type: "text", required: true, admin: { width: "65%" } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "SEO & Footer",
          fields: [
            {
              name: "siteTitle",
              type: "text",
              defaultValue: "The AdLaw Compendium",
              label: "Navbar & Footer Brand Title",
            },
            {
              name: "siteSubtitle",
              type: "text",
              defaultValue: "ASCI × Khaitan & Co · Digital Edition",
              label: "Navbar Subtitle",
            },
            {
              name: "pollQuestion",
              type: "text",
              defaultValue: "Which regulatory area creates the biggest compliance friction in 2026?",
              label: "Stakeholder Hub Poll Question",
            },
            {
              name: "ogImage",
              type: "upload",
              relationTo: "media",
              label: "Default Social Share (OG) Image",
              admin: {
                description: "Recommended 1200×630px image for LinkedIn, X, and WhatsApp previews.",
              },
            },
            {
              name: "footerDisclaimer",
              type: "text",
              defaultValue:
                "For informational purposes only; does not constitute formal legal advice.",
              label: "Footer Legal Disclaimer",
            },
          ],
        },
      ],
    },
  ],
};
