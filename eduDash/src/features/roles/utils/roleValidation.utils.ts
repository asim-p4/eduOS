import { z } from 'zod';

export const permissionActionSchema = z.enum([
  'view',
  'create',
  'edit',
  'delete',
  'manage',
]);

export const addRoleSchema = z.object({
  roleName: z
    .string()
    .trim()
    .min(1, 'Role name is required')
    .min(3, 'Role name must be at least 3 characters')
    .max(50, 'Role name cannot exceed 50 characters'),
  description: z
    .string()
    .trim()
    .max(200, 'Description cannot exceed 200 characters'),
  department: z
    .string()
    .trim()
    .min(1, 'Department is required'),
  permissions: z
    .record(z.string(), z.array(permissionActionSchema))
    .refine(
      (record) => Object.values(record).some((actions) => actions && actions.length > 0),
      {
        message: 'Please select at least one module permission.',
      }
    ),
});
export type AddRoleFormValues = z.infer<typeof addRoleSchema>;
