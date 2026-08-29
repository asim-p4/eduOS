import { User } from "../models/user.model.js";
import { env } from "../config/env.js";

export const seedAdminUser = async (): Promise<void> => {
  try {
    const adminEmail = env.ADMIN_EMAIL.toLowerCase().trim();
    const adminPassword = env.ADMIN_PASSWORD;
    const adminName = env.ADMIN_NAME;

    // Check if an Admin user already exists with this email or with the Admin role
    const existingAdmin = await User.findOne({
      $or: [{ email: adminEmail }, { role: "Admin" }],
    });

    if (existingAdmin) {
      console.log(`ℹ️ Admin user already exists (${existingAdmin.email}). Skipping seeder.`);
      return;
    }

    // Create default Admin (password will be automatically hashed by Mongoose pre('save') hook)
    const newAdmin = await User.create({
      fullName: adminName,
      email: adminEmail,
      password: adminPassword,
      role: "Admin",
      status: "Active",
    });

    console.log(`✅ Default Admin user successfully seeded! (Email: ${newAdmin.email})`);
  } catch (error) {
    console.error("❌ Error seeding Admin user:", error);
  }
};
