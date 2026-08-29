import { z } from "zod";

const envSchema = z.object({
  PORT: z.string({ required_error: "PORT is required" }).min(1, "PORT cannot be empty"),
  DB_URI: z.string({ required_error: "DB_URI is required" }).min(1, "DB_URI cannot be empty"),
  VITE_URL: z.string({ required_error: "VITE_URL is required" }).min(1, "VITE_URL cannot be empty"),
  JWT_SECRET: z.string({ required_error: "JWT_SECRET is required" }).min(1, "JWT_SECRET cannot be empty"),
  ADMIN_NAME: z.string({ required_error: "ADMIN_NAME is required" }).min(1, "ADMIN_NAME cannot be empty"),
  ADMIN_EMAIL: z.string({ required_error: "ADMIN_EMAIL is required" }).email("ADMIN_EMAIL must be a valid email"),
  ADMIN_PASSWORD: z.string({ required_error: "ADMIN_PASSWORD is required" }).min(1, "ADMIN_PASSWORD cannot be empty"),
});

const parseEnv = () => {
  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    console.error("❌ Invalid or missing environment variables in .env:");
    console.error(JSON.stringify(result.error.format(), null, 2));
    process.exit(1);
  }

  return result.data;
};

export const env = parseEnv();
export type EnvConfig = z.infer<typeof envSchema>;
