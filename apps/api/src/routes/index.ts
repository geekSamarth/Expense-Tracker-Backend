import { Router } from "express";
import { healthRouter } from "./health.routes";

// All v1 routes are registered here, e.g. apiRouter.use("/auth", authRouter)
export const apiRouter = Router();

apiRouter.use("/health", healthRouter);
