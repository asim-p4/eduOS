import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User, IUser } from "../models/user.model.js";
import { env } from "../config/env.js";
import { asyncHandler } from "./asyncHandler.js";

// Extend Express Request type globally to include authenticated user
declare global {
  namespace Express {
    interface Request {
      user?: IUser;
    }
  }
}

interface JwtPayload {
  id: string;
  email: string;
  role: "Admin" | "Student";
  iat?: number;
  exp?: number;
}

// 1. Authenticate Middleware: Reads HTTP-Only cookie / Bearer token, verifies JWT & attaches req.user
export const authenticate = asyncHandler(
  async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    let token: string | undefined = req.cookies?.accessToken;

    // Optional fallback to Authorization header
    if (!token && req.headers.authorization?.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      const error: any = new Error("Authentication required. Please log in.");
      error.statusCode = 401;
      throw error;
    }

    let decoded: JwtPayload;
    try {
      decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
    } catch (err) {
      const error: any = new Error("Invalid or expired session. Please log in again.");
      error.statusCode = 401;
      throw error;
    }

    // Verify user still exists and account is Active in MongoDB
    const user = await User.findById(decoded.id);
    if (!user) {
      const error: any = new Error("User associated with this session no longer exists.");
      error.statusCode = 401;
      throw error;
    }

    if (user.status !== "Active") {
      const error: any = new Error("Your account is not active. Please contact administration.");
      error.statusCode = 403;
      throw error;
    }

    // Attach verified user to Request object for all downstream controllers
    req.user = user;
    next();
  }
);

// 2. Authorize Middleware: Restricts access to specified roles (e.g. requireRole("Admin"))
export const requireRole = (...allowedRoles: ("Admin" | "Student")[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      const error: any = new Error("Access denied. You do not have permission to perform this action.");
      error.statusCode = 403;
      throw error;
    }
    next();
  };
};
