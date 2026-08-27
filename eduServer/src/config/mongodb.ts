import mongoose from "mongoose";

export async function connectDB(): Promise<void> {
  const uri = process.env.DB_URI;

  if (!uri) {
    console.warn("DB_URI environment variable is not defined.");
    return;
  }

  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
}
