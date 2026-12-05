import type { CollectionConfig } from "payload";
import { isAdmin, isAdminOrEditor } from "../lib/access";

export const ForumThreads: CollectionConfig = {
  slug: "forum-threads",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "status", "persona", "author", "chapterNum", "upvotes"],
    group: "Stakeholder Hub",
    description:
      "Moderate community Q&A threads. Public submissions start as Pending until approved (set Status to Published).",
  },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: isAdmin,
  },
  hooks: {
    beforeValidate: [
      ({ data, req, operation }) => {
        if (!data) return data;
        if (operation === "create" && !data.status) {
          data.status = req.user ? "published" : "pending";
        }
        return data;
      },
    ],
  },
  fields: [
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "published",
      admin: {
        position: "sidebar",
        description: "Only Published threads appear on the public Stakeholder Hub.",
      },
      access: {
        update: ({ req: { user } }) => Boolean(user && (user.role === "admin" || user.role === "editor")),
      },
      options: [
        { label: "Published (Visible)", value: "published" },
        { label: "Pending Review", value: "pending" },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "persona",
          type: "select",
          required: true,
          admin: { width: "33%" },
          options: [
            "Brand/Advertiser",
            "Creative Agency",
            "In-House Counsel",
            "Influencer/Creator",
            "Media/Platform",
          ],
        },
        {
          name: "author",
          type: "text",
          required: true,
          admin: { width: "34%" },
        },
        {
          name: "chapterNum",
          type: "number",
          defaultValue: 1,
          label: "Chapter #",
          admin: { width: "33%" },
        },
      ],
    },
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "body",
      type: "textarea",
      required: true,
    },
    {
      name: "upvotes",
      type: "number",
      defaultValue: 1,
    },
    {
      name: "replies",
      type: "array",
      fields: [
        { name: "author", type: "text", required: true },
        { name: "text", type: "textarea", required: true },
      ],
    },
  ],
};
