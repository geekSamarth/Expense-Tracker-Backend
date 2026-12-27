import type { ErrorRequestHandler } from "express";
import type { ApiFailure } from "@expense/shared";
import { z, ZodError } from "zod";
import { ApiError } from "../utils/apiError";
import { logger } from "../config/logger";
import { isProduction } from "../config/env";

/** Turns any thrown value into an ApiError. */
function toApiError(err: unknown): ApiError {
  if (err instanceof ApiError) return err;

  if (err instanceof ZodError) {
    return new ApiError(
      400,
      "VALIDATION_ERROR",
      "Invalid input",
      z.flattenError(err).fieldErrors
    );
  }

  // Malformed JSON body (thrown by express.json())
  if (
    typeof err === "object" &&
    err !== null &&
    "type" in err &&
    err.type === "entity.parse.failed"
  ) {
    return ApiError.badRequest("Malformed JSON in request body");
  }

  return new ApiError(500, "INTERNAL_ERROR", "Something went wrong");
}

// Express recognises error middleware by its 4 parameters, so `_next` must stay
export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  const apiError = toApiError(err);

  const context = { method: req.method, path: req.originalUrl };
  if (apiError.statusCode >= 500) {
    // A bug: log the ORIGINAL error with its full stack trace
    logger.error({ ...context, err }, apiError.message);
  } else {
    // A client mistake: a short warning is enough
    logger.warn({ ...context, code: apiError.code }, apiError.message);
  }

  const body: ApiFailure & { stack?: string } = {
    ok: false,
    error: {
      code: apiError.code,
      message: apiError.message,
      ...(apiError.fieldErrors && { fieldErrors: apiError.fieldErrors }),
    },
    // Stack traces help in development but must never leak in production
    ...(!isProduction && err instanceof Error && { stack: err.stack }),
  };

  res.status(apiError.statusCode).json(body);
};
