import { Router } from "express";
import { validate } from "../middlewares/validator.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { loginSchema, verifyOtpSchema } from "../validations/auth.validation.js";
import { login, verifyOtp, getMe, logout } from "../controllers/auth.controller.js";

const router = Router();

// Public routes
router.post("/login", validate(loginSchema), login);
router.post("/verify-otp", validate(verifyOtpSchema), verifyOtp);

// Protected session routes
router.get("/me", authenticate, getMe);
router.post("/logout", authenticate, logout);

export default router;
