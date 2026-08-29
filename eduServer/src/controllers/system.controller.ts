import { Request, Response } from "express";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import * as systemService from "../services/system.service.js";

// POST /system/departments - Create a new department
export const createDepartment = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const newDepartment = await systemService.createDepartment(req.body);

    res.status(201).json({
      status: "success",
      message: "Department created successfully",
      data: newDepartment,
    });
  }
);

// GET /system/departments - Fetch all departments
export const getDepartments = asyncHandler(
  async (_req: Request, res: Response): Promise<void> => {
    const departments = await systemService.getDepartments();

    res.status(200).json({
      status: "success",
      results: departments.length,
      data: departments,
    });
  }
);

// POST /system/modules - Create a new module
export const createModule = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const newModule = await systemService.createModule(req.body);

    res.status(201).json({
      status: "success",
      message: "Module created successfully",
      data: newModule,
    });
  }
);

// GET /system/modules - Fetch all modules
export const getModules = asyncHandler(
  async (_req: Request, res: Response): Promise<void> => {
    const modules = await systemService.getModules();

    res.status(200).json({
      status: "success",
      results: modules.length,
      data: modules,
    });
  }
);
