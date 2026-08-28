import { z } from "zod";

export const permissionActionEnum = z.enum([
  "view",
  "create",
  "edit",
  "delete",
  "manage",
]);

export const modulePermissionSchema = z.object({
  module: z
    .string({ required_error: "Module identifier is required" })
    .trim()
    .min(1, "Module identifier cannot be empty"),
  actions: z
    .array(permissionActionEnum, {
      required_error: "Actions array is required",
    })
    .min(1, "Each selected module must have at least one action"),
});

export const createRoleSchema = z.object({
  body: z.object({
    name: z
      .string({ required_error: "Role name is required" })
      .trim()
      .min(3, "Role name must be at least 3 characters")
      .max(50, "Role name cannot exceed 50 characters"),
    description: z.string().trim().optional().default(""),
    department: z
      .string({ required_error: "Department is required" })
      .trim()
      .min(1, "Department cannot be empty"),
    type: z.enum(["System", "Custom"]).optional().default("Custom"),
    status: z.enum(["Active", "Inactive"]).optional().default("Active"),
    permissions: z
      .array(modulePermissionSchema, {
        required_error: "Permissions array is required",
      })
      .min(1, "At least one module permission must be selected"),
  }),
});

export type CreateRoleInput = z.infer<typeof createRoleSchema>["body"];
