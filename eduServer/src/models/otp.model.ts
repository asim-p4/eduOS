import mongoose, { Schema, Document, Model } from "mongoose";
import bcrypt from "bcryptjs";

export interface IOtp extends Document {
  email: string;
  otp: string;
  attempts: number;
  createdAt: Date;
  compareOtp(enteredOtp: string): Promise<boolean>;
}

const otpSchema = new Schema<IOtp>(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
      index: true,
    },
    otp: {
      type: String,
      required: [true, "OTP is required"],
    },
    attempts: {
      type: Number,
      default: 0,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      expires: 10,
    },
  },
  {
    versionKey: false,
  }
);

// Pre-save hook: automatically hash OTP before saving
otpSchema.pre("save", async function (next) {
  if (!this.isModified("otp") || !this.otp) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.otp = await bcrypt.hash(this.otp, salt);
  next();
});

// Helper method: compare entered OTP with hashed OTP in MongoDB
otpSchema.methods.compareOtp = async function (
  enteredOtp: string
): Promise<boolean> {
  if (!this.otp) return false;
  return await bcrypt.compare(enteredOtp, this.otp);
};

export const Otp: Model<IOtp> =
  mongoose.models.Otp || mongoose.model<IOtp>("Otp", otpSchema);
