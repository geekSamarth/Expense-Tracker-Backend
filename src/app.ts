import express, { Application } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";
import { envConfig } from "./config/env";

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
app.use(
  morgan(":method :url :status :res[content-length] - :response-time ms")
);
app.get("/health", (req, res) => {
  res.status(200).json({ success: true, message: "Server is healthy" });
});

export default app;
