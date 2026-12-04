import type { CollectionConfig } from "payload";

export const ForumThreads: CollectionConfig = {
  slug: "forum-threads",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "persona", "author", "chapterNum", "upvotes"],
    group: "Stakeholder Hub",
  },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
  },
  fields: [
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
