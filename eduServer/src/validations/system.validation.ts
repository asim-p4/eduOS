import { z } from "zod";

export const createDepartmentSchema = z.object({
  body: z.object({
    name: z
      .string({ required_error: "Department name is required" })
      .trim()
      .min(2, "Department name must be at least 2 characters")
      .max(100, "Department name cannot exceed 100 characters"),
  }),
});

export const createModuleSchema = z.object({
  body: z.object({
    name: z
      .string({ required_error: "Module name is required" })
      .trim()
      .min(2, "Module name must be at least 2 characters")
      .max(100, "Module name cannot exceed 100 characters"),
  }),
});

export type CreateDepartmentInput = z.infer<typeof createDepartmentSchema>["body"];
export type CreateModuleInput = z.infer<typeof createModuleSchema>["body"];
