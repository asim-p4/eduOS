import { Role, IRole } from "../models/role.model.js";
import { CreateRoleInput } from "../validations/role.validation.js";
import { AppError } from "../middlewares/errorHandler.js";

export class RoleService {
  async createRole(input: CreateRoleInput): Promise<IRole> {
    const trimmedName = input.name.trim();

    // 1. Check for case-insensitive duplicate name
    const existing = await Role.findOne({
      name: { $regex: new RegExp(`^${trimmedName}$`, "i") },
    });

    if (existing) {
      const error: AppError = new Error(
        `A role with the name "${trimmedName}" already exists`
      );
      error.statusCode = 409;
      throw error;
    }

    // 2. Business Rule: Ensure "view" is included if create, edit, delete, or manage is granted
    const sanitizedPermissions = input.permissions.map((p) => {
      const actionsSet = new Set(p.actions);
      const hasPrivilegedAction =
        actionsSet.has("create") ||
        actionsSet.has("edit") ||
        actionsSet.has("delete") ||
        actionsSet.has("manage");

      if (hasPrivilegedAction) {
        actionsSet.add("view");
      }

      return {
        module: p.module,
        actions: Array.from(actionsSet) as (
          | "view"
          | "create"
          | "edit"
          | "delete"
          | "manage"
        )[],
      };
    });

    // 3. Create document in MongoDB (always enforce type: 'Custom')
    const role = await Role.create({
      name: trimmedName,
      description: input.description?.trim() || "",
      department: input.department.trim(),
      status: input.status,
      usersCount: 0,
      permissions: sanitizedPermissions,
    });

    return role;
  }
}

export const roleService = new RoleService();
