import { Role } from "@prisma/client";

export type Permission =
  | "can_edit_books"
  | "can_create_tests"
  | "can_moderate_chat"
  | "can_manage_users"
  | "can_view_logs"
  | "can_manage_xp"
  | "can_manage_medals"
  | "can_manage_system";

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  OWNER: [
    "can_edit_books",
    "can_create_tests",
    "can_moderate_chat",
    "can_manage_users",
    "can_view_logs",
    "can_manage_xp",
    "can_manage_medals",
    "can_manage_system"
  ],
  ADMIN: [
    "can_edit_books",
    "can_create_tests",
    "can_manage_users",
    "can_manage_xp",
    "can_manage_medals",
    "can_view_logs"
  ],
  MODERATOR: ["can_moderate_chat"],
  CURATOR: ["can_edit_books"],
  MENTOR: ["can_create_tests"],
  MEMBER: []
};

export function hasPermission(role: Role, permission: Permission) {
  return ROLE_PERMISSIONS[role].includes(permission);
}

