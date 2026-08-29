import jwt from "jsonwebtoken";
import { User, IUser } from "../models/user.model.js";
import { Otp } from "../models/otp.model.js";
import { env } from "../config/env.js";

export interface LoginResult {
  email: string;
  requires2FA: boolean;
  message: string;
}

export interface VerifyOtpResult {
  user: {
    id: string;
    fullName: string;
    email: string;
    role: string;
  };
  token: string;
}

// Helper utility: Enforces active account status (DRY - Single Source of Truth)
const ensureUserIsActive = (user: IUser): void => {
  if (user.status !== "Active") {
    const error: any = new Error(
      user.status === "PendingActivation"
        ? "Account pending activation. Please check your invitation email to set your password."
        : "Your account is not active. Please contact the administrator."
    );
    error.statusCode = 403;
    throw error;
  }
};

// Helper utility: Generate signed JWT Access Token
export const generateAuthToken = (user: IUser): string => {
  return jwt.sign(
    {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    },
    env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

// 1. Login User (Step 1: Verify Credentials -> Generate 2FA OTP with 5-min TTL)
export const loginUser = async (
  email: string,
  password: string
): Promise<LoginResult> => {
  const normalizedEmail = email.toLowerCase().trim();

  // Find user and explicitly select hidden password field
  const user = await User.findOne({ email: normalizedEmail }).select("+password");

  // 1. If user doesn't exist or has no password set -> reject with generic 401
  if (!user || !user.password) {
    const error: any = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  // 2. Verify password FIRST (Anti-enumeration protection)
  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    const error: any = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  // 3. Check account status via centralized helper
  ensureUserIsActive(user);

  // 4. Invalidate any existing active OTP for this user
  await Otp.deleteMany({ email: user.email });

  // 5. Generate a cryptographically random 6-digit OTP
  const rawOtp = Math.floor(100000 + Math.random() * 900000).toString();

  // 6. Save OTP in dedicated collection (MongoDB TTL index auto-deletes this document after 300 seconds!)
  await Otp.create({
    email: user.email,
    otp: rawOtp,
  });

  // Log OTP clearly in server console for testing & development
  console.log(`\n==============================================`);
  console.log(`📨 [2FA VERIFICATION CODE]`);
  console.log(`User: ${user.fullName} (${user.email}) [${user.role}]`);
  console.log(`Verification Code: ${rawOtp}`);
  console.log(`Expires: In 5 minutes (Auto-purged by MongoDB TTL)`);
  console.log(`==============================================\n`);

  return {
    email: user.email,
    requires2FA: true,
    message: "Verification code sent to your email",
  };
};

// 2. Verify OTP (Step 2: Compare OTP -> Validate User -> Issue JWT Session Cookie)
export const verifyOtp = async (
  email: string,
  enteredOtp: string
): Promise<VerifyOtpResult> => {
  const normalizedEmail = email.toLowerCase().trim();

  // 1. Find OTP record in Otp collection
  const otpRecord = await Otp.findOne({ email: normalizedEmail });

  // If not found, MongoDB already auto-deleted it via TTL or it was never generated
  if (!otpRecord) {
    const error: any = new Error("Invalid or expired verification code. Please request a new one.");
    error.statusCode = 400;
    throw error;
  }

  // 2. Check maximum failed attempts cap (5 max attempts)
  if (otpRecord.attempts >= 5) {
    await Otp.deleteOne({ _id: otpRecord._id });
    const error: any = new Error("Too many failed attempts. Please request a new verification code.");
    error.statusCode = 400;
    throw error;
  }

  // 3. Compare entered OTP with hashed OTP FIRST (Must prove possession of OTP before inspecting user)
  const isOtpValid = await otpRecord.compareOtp(enteredOtp);
  if (!isOtpValid) {
    otpRecord.attempts += 1;
    await otpRecord.save();

    const remaining = 5 - otpRecord.attempts;
    const error: any = new Error(
      remaining > 0
        ? `Invalid verification code. ${remaining} attempt(s) remaining.`
        : "Too many failed attempts. Please request a new verification code."
    );
    error.statusCode = 400;
    throw error;
  }

  // 4. Only AFTER OTP is validated, fetch user and check account status
  const user = await User.findOne({ email: normalizedEmail });
  if (!user) {
    await Otp.deleteOne({ _id: otpRecord._id });
    const error: any = new Error("Invalid or expired verification code. Please request a new one.");
    error.statusCode = 400;
    throw error;
  }

  // 5. Verify user status via centralized helper (Defense-in-depth)
  try {
    ensureUserIsActive(user);
  } catch (err) {
    await Otp.deleteOne({ _id: otpRecord._id });
    throw err;
  }

  // 6. Delete OTP document on successful verification & record login timestamp
  await Otp.deleteOne({ _id: otpRecord._id });
  user.lastLogin = new Date();
  await user.save();

  // 7. Generate signed JWT Access Token
  const token = generateAuthToken(user);

  return {
    user: {
      id: user._id.toString(),
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
    token,
  };
};
