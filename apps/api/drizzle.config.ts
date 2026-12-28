import { defineConfig } from "drizzle-kit";
import { env } from "./src/config/env";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema/index.ts",
  out: "./drizzle", // generated SQL migration files (commit these)
  casing: "snake_case", // must match the casing in src/db/index.ts
  dbCredentials: { url: env.DATABASE_URL },
  strict: true, // ask for confirmation before risky changes
  verbose: true, // print the SQL it runs
});
