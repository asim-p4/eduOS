import { Router } from "express";
import { createRole } from "../controllers/role.controller.js";
import { validate } from "../middlewares/validator.js";
import { createRoleSchema } from "../validations/role.validation.js";

const router = Router();

// create role & permissions
router.post("/", validate(createRoleSchema), createRole);

export default router;
