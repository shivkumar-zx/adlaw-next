import type { CollectionConfig } from "payload";
import { isAdmin, isAdminOrSelf } from "../lib/access";

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "email",
    defaultColumns: ["name", "email", "role"],
    group: "System",
    description:
      "Manage dashboard users and permissions (Admin = full access, Editor = content & settings, Contributor = articles & case laws).",
  },
  access: {
    read: isAdminOrSelf,
    create: isAdmin,
    update: isAdminOrSelf,
    delete: isAdmin,
  },
  fields: [
    {
      name: "name",
      type: "text",
      label: "Full Name",
    },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "admin",
      saveToJWT: true,
      access: {
        update: ({ req: { user } }) => Boolean(user && user.role === "admin"),
      },
      options: [
        { label: "Admin (Full Access)", value: "admin" },
        { label: "Editor (Chapters, Cases, Blogs & Settings)", value: "editor" },
        { label: "Contributor (Articles & Case Laws Only)", value: "contributor" },
      ],
    },
  ],
};
