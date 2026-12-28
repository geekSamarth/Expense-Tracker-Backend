import { Router } from "express";
import type { HealthStatus } from "@expense/shared";
import { sendSuccess } from "../utils/apiResponse";

export const healthRouter = Router();

healthRouter.get("/", (_req, res) => {
  sendSuccess<HealthStatus>(res, {
    status: "up",
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});
