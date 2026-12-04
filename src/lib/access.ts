import type { Access } from "payload";

export const isAdmin: Access = ({ req: { user } }) => {
  return Boolean(user && user.role === "admin");
};

export const isAdminOrEditor: Access = ({ req: { user } }) => {
  return Boolean(user && (user.role === "admin" || user.role === "editor"));
};

export const isStaff: Access = ({ req: { user } }) => {
  return Boolean(
    user &&
      (user.role === "admin" || user.role === "editor" || user.role === "contributor")
  );
};

export const isAdminOrSelf: Access = ({ req: { user }, id }) => {
  if (!user) return false;
  if (user.role === "admin") return true;
  return user.id === id;
};
