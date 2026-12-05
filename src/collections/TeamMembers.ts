import type { CollectionConfig } from "payload";
import { isAdmin, isAdminOrEditor } from "../lib/access";

export const TeamMembers: CollectionConfig = {
  slug: "team-members",
  defaultSort: "order",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["order", "name", "role", "organization", "email"],
    group: "Stakeholder Hub",
    description:
      "Manage the Editorial Team & Directory cards shown in the Stakeholder Hub.",
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "order",
          type: "number",
          defaultValue: 1,
          admin: { width: "20%" },
        },
        {
          name: "name",
          type: "text",
          required: true,
          admin: { width: "40%" },
        },
        {
          name: "organization",
          type: "text",
          required: true,
          defaultValue: "Khaitan & Co",
          admin: { width: "40%" },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "role",
          type: "text",
          required: true,
          admin: { width: "50%" },
        },
        {
          name: "email",
          type: "text",
          label: "Email or Contact Info",
          admin: { width: "50%" },
        },
      ],
    },
    {
      name: "highlight",
      type: "checkbox",
      defaultValue: false,
      label: "Highlight Card (Teal background, e.g. ASCI Secretariat)",
    },
    {
      name: "bioNote",
      type: "textarea",
      label: "Optional Description (used instead of email if filled)",
    },
  ],
};
