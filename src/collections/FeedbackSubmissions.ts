import type { CollectionConfig } from "payload";

export const FeedbackSubmissions: CollectionConfig = {
  slug: "feedback-submissions",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "org", "topic", "createdAt"],
    group: "Stakeholder Hub",
  },
  access: {
    read: () => true,
    create: () => true,
  },
  fields: [
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true, admin: { width: "50%" } },
        { name: "org", type: "text", required: true, label: "Organization / Role", admin: { width: "50%" } },
      ],
    },
    {
      name: "topic",
      type: "text",
      required: true,
    },
    {
      name: "message",
      type: "textarea",
      required: true,
    },
  ],
};
