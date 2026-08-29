import { Router } from "express";
import { createRole, getRoles } from "../controllers/role.controller.js";
import { validate } from "../middlewares/validator.js";
import { createRoleSchema } from "../validations/role.validation.js";

const router = Router();

// GET /roles - Fetch all roles
router.get("/", getRoles);

// POST /roles - Create role & permissions
router.post("/", validate(createRoleSchema), createRole);

export default router;
