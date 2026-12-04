import type { CollectionConfig } from "payload";

export const PollOptions: CollectionConfig = {
  slug: "poll-options",
  admin: {
    useAsTitle: "label",
    defaultColumns: ["order", "label", "votes"],
    group: "Stakeholder Hub",
  },
  access: {
    read: () => true,
    update: () => true,
  },
  fields: [
    {
      name: "order",
      type: "number",
      defaultValue: 1,
    },
    {
      name: "label",
      type: "text",
      required: true,
    },
    {
      name: "votes",
      type: "number",
      defaultValue: 0,
    },
  ],
};
