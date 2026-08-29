import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env.js";
import { connectDB } from "./config/mongodb.js";
import { seedAdminUser } from "./seeders/admin.seeder.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import authRoutes from "./routes/auth.routes.js";
import roleRoutes from "./routes/role.routes.js";
import systemRoutes from "./routes/system.routes.js";
import admissionRoutes from "./routes/admission.routes.js";

const app = express();

app.use(
  cors({
    origin: env.VITE_URL,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", uptime: process.uptime() });
});

// Authentication routes (Login, 2FA, etc.)
app.use("/auth", authRoutes);

// Roles domain routes
app.use("/roles", roleRoutes);

// System domain routes (Departments & Modules CRUD)
app.use("/system", systemRoutes);

// Admissions domain routes
app.use("/admissions", admissionRoutes);

app.use(errorHandler);

connectDB().then(async () => {
  await seedAdminUser();
});

app.listen(env.PORT, () => {
  console.log(`Server running on http://localhost:${env.PORT}`);
});

export default app;
