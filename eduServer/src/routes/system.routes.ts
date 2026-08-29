import { Router } from "express";
import {
  createDepartment,
  getDepartments,
  createModule,
  getModules,
} from "../controllers/system.controller.js";
import { validate } from "../middlewares/validator.js";
import { authenticate, requireRole } from "../middlewares/auth.middleware.js";
import {
  createDepartmentSchema,
  createModuleSchema,
} from "../validations/system.validation.js";

const router = Router();

// Protect all system routes with Admin authentication
router.use(authenticate, requireRole("Admin"));

// ==================== DEPARTMENTS ====================
router.post("/departments", validate(createDepartmentSchema), createDepartment);
router.get("/departments", getDepartments);

// ==================== MODULES ====================
router.post("/modules", validate(createModuleSchema), createModule);
router.get("/modules", getModules);

export default router;
