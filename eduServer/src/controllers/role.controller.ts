import { Request, Response } from "express";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import { roleService } from "../services/role.service.js";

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
