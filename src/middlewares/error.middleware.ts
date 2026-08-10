import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { ApiError } from "../utils/apiError";
import mongoose from "mongoose";
import { logger } from "../config/logger";
import { envConfig } from "../config/env";

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let error = err;
  // converting zod validation error into standard ApiError format and message
  if (error instanceof ZodError) {
    const messages = error.issues.map((issue) => issue.message);
    error = new ApiError(400, "Validation Failed", messages);
  }
  // converting mongoose validation error into standard ApiError format and message
  else if (error instanceof mongoose.Error.ValidationError) {
    const messages = Object.values(error.errors).map((error) => error.message);
    error = new ApiError(400, "Database Validation Failed", messages);
  }
  // Mongoose duplicate key error
  else if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code: number }).code === 11000
  ) {
    error = new ApiError(409, "Duplicate field value entered", []);
  }
  const apiError = error as ApiError;
  logger.error(
    { err: apiError, path: req.path, method: req.method },
    apiError.message
  );

  res.status(apiError.statusCode).json({
    success: false,
    message: apiError.message,
    errors: apiError.errors,
    ...(envConfig.NODE_ENV !== "production" && { stack: apiError.stack }),
  });
};
