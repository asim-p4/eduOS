import { Router } from "express";
import { validate } from "../middlewares/validator.js";
import { createAdmissionSchema } from "../validations/admission.validation.js";
import {
  createAdmission,
  getAdmissions,
  getAdmissionById,
} from "../controllers/admission.controller.js";

const router = Router();

// Routes for /admissions
router.post("/", validate(createAdmissionSchema), createAdmission);
router.get("/", getAdmissions);
router.get("/:id", getAdmissionById);

export default router;
