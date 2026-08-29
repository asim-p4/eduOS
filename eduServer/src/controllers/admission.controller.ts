import { Request, Response } from "express";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import * as admissionService from "../services/admission.service.js";

// POST /admissions - Create a new admission application
export const createAdmission = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const newAdmission = await admissionService.createAdmission(req.body);

    res.status(201).json({
      status: "success",
      message: "Admission application created successfully",
      data: newAdmission,
    });
  }
);

// GET /admissions - Fetch all admission applications
export const getAdmissions = asyncHandler(
  async (_req: Request, res: Response): Promise<void> => {
    const admissions = await admissionService.getAdmissions();

    res.status(200).json({
      status: "success",
      results: admissions.length,
      data: admissions,
    });
  }
);

// GET /admissions/:id - Fetch single admission by ID
export const getAdmissionById = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const id = req.params.id as string;
    const admission = await admissionService.getAdmissionById(id);

    res.status(200).json({
      status: "success",
      data: admission,
    });
  }
);
