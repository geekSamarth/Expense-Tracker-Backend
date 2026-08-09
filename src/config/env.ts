import { z } from "zod";
import dotenv from "dotenv";

dotenv.config();

const createEnvConfig = (envConfig: NodeJS.ProcessEnv) => {
  const envSchema = z.object({
    PORT: z.coerce.number(),
    MONGO_URI: z.string().nonempty(),
    ALLOWED_CORS_ORIGIN: z.string().nonempty(),
    ACCESS_JWT_SECRET: z.string().nonempty(),
    REFRESH_JWT_SECRET: z.string().nonempty(),
    ACCESS_JWT_EXPIRY: z.string().default("15m"),
    REFRESH_JWT_EXPIRY: z.string().default("7d"),
    NODE_ENV: z.string().default("development"),
  });

  const validationResult = envSchema.safeParse(envConfig);
  if (validationResult.success) {
    return validationResult.data;
  } else {
    const errorMessage = validationResult.error.issues
      .map((issue) => issue.message)
      .join(", ");
    throw new Error(errorMessage);
  }
};

const envConfig = createEnvConfig(process.env);
export { envConfig };
