import type { GlobalConfig } from "payload";
import { isAdminOrEditor } from "../lib/access";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Site & Homepage Settings",
  admin: {
    group: "System",
  },
  access: {
    read: () => true,
    update: isAdminOrEditor,
  },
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
};
