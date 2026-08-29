import { Department, IDepartment, SystemModule, IModule } from "../models/system.model.js";
import { CreateDepartmentInput, CreateModuleInput } from "../validations/system.validation.js";
import { AppError } from "../middlewares/errorHandler.js";

// ==================== DEPARTMENTS ====================

// 1. Create a new Department
export const createDepartment = async (
  input: CreateDepartmentInput
): Promise<IDepartment> => {
  const trimmedName = input.name.trim();

  // Case-insensitive duplicate check
  const existing = await Department.findOne({
    name: { $regex: new RegExp(`^${trimmedName}$`, "i") },
  });

  if (existing) {
    const error: AppError = new Error(
      `A department with the name "${trimmedName}" already exists`
    );
    error.statusCode = 409;
    throw error;
  }

  const department = await Department.create({
    name: trimmedName,
  });

  return department;
};

// 2. Fetch all Departments
export const getDepartments = async (): Promise<IDepartment[]> => {
  return await Department.find().sort({ name: 1 });
};

// ==================== MODULES ====================

// 3. Create a new Module
export const createModule = async (
  input: CreateModuleInput
): Promise<IModule> => {
  const trimmedName = input.name.trim();

  // Case-insensitive duplicate check
  const existing = await SystemModule.findOne({
    name: { $regex: new RegExp(`^${trimmedName}$`, "i") },
  });

  if (existing) {
    const error: AppError = new Error(
      `A module with the name "${trimmedName}" already exists`
    );
    error.statusCode = 409;
    throw error;
  }

  const moduleDoc = await SystemModule.create({
    name: trimmedName,
  });

  return moduleDoc;
};

// 4. Fetch all Modules
export const getModules = async (): Promise<IModule[]> => {
  return await SystemModule.find().sort({ name: 1 });
};
