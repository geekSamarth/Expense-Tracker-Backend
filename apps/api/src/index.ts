import { createApp } from "./app";
import { env } from "./config/env";
import { logger } from "./config/logger";
import { closeDB, connectDB } from "./db";

async function start() {
  // Connect to the database BEFORE accepting requests
  await connectDB();

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    logger.info(
      `API running on http://localhost:${env.PORT} (${env.NODE_ENV})`
    );
  });

  // Graceful shutdown: finish in-flight requests, then close the database
  function shutdown(signal: string) {
    logger.info(`${signal} received, shutting down`);
    server.close(async () => {
      await closeDB();
      process.exit(0);
    });
    // Force exit if connections don't close in time
    setTimeout(() => process.exit(1), 10_000).unref();
  }

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

process.on("unhandledRejection", (reason) => {
  logger.fatal({ err: reason }, "Unhandled promise rejection");
  process.exit(1);
});

start().catch((err: unknown) => {
  logger.fatal({ err }, "Failed to start the server");
  process.exit(1);
});
