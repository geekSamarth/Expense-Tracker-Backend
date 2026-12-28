import { Router } from "express";
import type { HealthStatus } from "@expense/shared";
import { isDBHealthy } from "../db";
import { ApiError } from "../utils/apiError";
import { sendSuccess } from "../utils/apiResponse";

export const healthRouter = Router();

// Express 5 passes errors thrown in async handlers to the error middleware
healthRouter.get("/", async (_req, res) => {
  if (!(await isDBHealthy())) {
    // 503 tells hosting platforms and load balancers "don't send traffic here"
    throw ApiError.serviceUnavailable("Database is unavailable");
  }

  sendSuccess<HealthStatus>(res, {
    status: "up",
    database: "up",
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});
