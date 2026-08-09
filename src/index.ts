import app from "./app";
import { connectDB } from "./config/dbConnection";
import { envConfig } from "./config/env";
import { logger } from "./config/logger";

connectDB()
  .then(() => {
    app.listen(envConfig.PORT, () => {
      logger.info(`Server is running on PORT ${envConfig.PORT}`);
    });
  })
  .catch((error) => {
    logger.error(error, `Failed to start the server`);
    process.exit(1);
  });
