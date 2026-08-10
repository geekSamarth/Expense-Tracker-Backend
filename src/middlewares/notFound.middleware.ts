import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/apiError";

export const notFound = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
};
