import mongoose from "mongoose";
import { envConfig } from "./env";
import { logger } from "./logger";

const connectDB = async (): Promise<void> => {
  try {
    const connectionInstance = await mongoose.connect(envConfig.MONGO_URI);
    logger.info(`MongoDB connected: ${connectionInstance.connection.host}`);
  } catch (error) {
    logger.error(error, "MongoDB connection failed");
    process.exit(1);
  }
};
export { connectDB };
