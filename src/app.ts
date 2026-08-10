import express, { Application } from "express";
import pinoHttp from "pino-http";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import { envConfig } from "./config/env";
import { logger } from "./config/logger";
import { notFound } from "./middlewares/notFound.middleware";
import { errorHandler } from "./middlewares/error.middleware";

const app: Application = express();
app.use(helmet());
app.use(
  cors({
    origin: envConfig.ALLOWED_CORS_ORIGIN,
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
  })
);
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(cookieParser());
app.use(compression());

if (envConfig.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

app.use(pinoHttp({ logger }));

app.get("/health", (req, res) => {
  res.status(200).json({ success: true, message: "Server is healthy" });
});

// error handling middlewares
app.use(notFound);
app.use(errorHandler);

export default app;
