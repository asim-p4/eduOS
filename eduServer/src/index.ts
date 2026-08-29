import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/mongodb.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import roleRoutes from "./routes/role.routes.js";
import systemRoutes from "./routes/system.routes.js";
import admissionRoutes from "./routes/admission.routes.js";

const app = express();
const PORT = process.env.PORT;

app.use(
  cors({
    origin: process.env.VITE_URL,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", uptime: process.uptime() });
});

// Roles domain routes
app.use("/roles", roleRoutes);

// System domain routes (Departments & Modules CRUD)
app.use("/system", systemRoutes);

// Admissions domain routes
app.use("/admissions", admissionRoutes);

app.use(errorHandler);

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;
