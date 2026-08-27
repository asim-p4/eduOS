import { Request, Response, NextFunction, RequestHandler } from "express";
import { AnyZodObject, ZodError, z } from "zod";
import mongoose from "mongoose";
import { AppError } from "./errorHandler.js";

export const validate = (schema: AnyZodObject): RequestHandler => {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        const error: AppError = new Error(
          err.issues.map((i) => i.message).join(", ")
        );
        error.statusCode = 400;
        return next(error);
      }
      next(err);
    }
  };
};

export const objectIdSchema = z.object({
  params: z.object({
    id: z.string().refine((val) => mongoose.isValidObjectId(val), {
      message: "Invalid ID format. Must be a valid MongoDB ObjectId",
    }),
  }),
});
