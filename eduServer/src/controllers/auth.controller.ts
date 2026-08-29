import { Request, Response } from "express";
import { asyncHandler } from "../middlewares/asyncHandler.js";
import { loginUser, verifyOtp as verifyOtpService } from "../services/auth.service.js";

// POST /auth/login - Step 1: Verify credentials and send 2FA OTP
export const login = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;
    const result = await loginUser(email, password);

    res.status(200).json({
      status: "success",
      message: result.message,
      data: {
        email: result.email,
        requires2FA: result.requires2FA,
      },
    });
  }
);

// POST /auth/verify-otp - Step 2: Verify 6-digit OTP and issue JWT cookie
export const verifyOtp = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { email, otp } = req.body;
    const { user, token } = await verifyOtpService(email, otp);

    // Set secure HTTP-Only Cookie
    res.cookie("accessToken", token, {
      httpOnly: true,
      secure: false, // Set to true in production with HTTPS
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.status(200).json({
      status: "success",
      message: "Authentication successful",
      data: {
        user,
        token,
      },
    });
  }
);

// GET /auth/me - Fetch current authenticated user profile
export const getMe = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const user = req.user;

    res.status(200).json({
      status: "success",
      data: {
        user: {
          id: user?._id,
          fullName: user?.fullName,
          email: user?.email,
          role: user?.role,
          status: user?.status,
          lastLogin: user?.lastLogin,
          createdAt: user?.createdAt,
        },
      },
    });
  }
);

// POST /auth/logout - Terminate session and clear cookie
export const logout = asyncHandler(
  async (_req: Request, res: Response): Promise<void> => {
    res.clearCookie("accessToken");

    res.status(200).json({
      status: "success",
      message: "Logged out successfully",
    });
  }
);
