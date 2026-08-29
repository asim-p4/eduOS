import { Request, Response } from "express";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import * as roleService from "../services/role.service.js";

// POST /roles - Create a new role & permissions
export const createRole = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const newRole = await roleService.createRole(req.body);

    res.status(201).json({
      status: "success",
      message: "Role created successfully",
      data: newRole,
    });
  }
);

// GET /roles - Fetch all roles
export const getRoles = asyncHandler(
  async (_req: Request, res: Response): Promise<void> => {
    const roles = await roleService.getRoles();

    res.status(200).json({
      status: "success",
      results: roles.length,
      data: roles,
    });
  }
);
