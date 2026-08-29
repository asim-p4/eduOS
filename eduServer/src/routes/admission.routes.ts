import { Router } from "express";
import { validate } from "../middlewares/validator.js";
import { authenticate, requireRole } from "../middlewares/auth.middleware.js";
import { createAdmissionSchema } from "../validations/admission.validation.js";
import {
  createAdmission,
  getAdmissions,
  getAdmissionById,
} from "../controllers/admission.controller.js";

const router = Router();

// Protect all admission routes with Admin authentication
router.use(authenticate, requireRole("Admin"));

// Routes for /admissions
router.post("/", validate(createAdmissionSchema), createAdmission);
router.get("/", getAdmissions);
router.get("/:id", getAdmissionById);

export default router;
