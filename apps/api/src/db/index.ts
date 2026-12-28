import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";
import { env } from "../config/env";
import { logger } from "../config/logger";
import * as schema from "./schema";

/**
 * A pool keeps a few connections open and reuses them,
 * instead of opening a new connection for every query.
 */
const pool = new Pool({
  connectionString: env.DATABASE_URL,
  max: 10, // at most 10 connections at once
  idleTimeoutMillis: 30_000, // close connections unused for 30s
  connectionTimeoutMillis: 5_000, // give up if no connection within 5s
});

// If an idle connection breaks (e.g. the database restarts), log it.
// Without this listener, the error would crash the whole process.
pool.on("error", (err) => {
  logger.error({ err }, "Unexpected PostgreSQL pool error");
});

/**
 * The Drizzle client used for every query in the app.
 * casing: "snake_case" maps camelCase keys in TypeScript (createdAt)
 * to snake_case columns in PostgreSQL (created_at).
 */
export const db = drizzle(pool, { schema, casing: "snake_case" });
export type Database = typeof db;

/** Checks the database is reachable. Called once on startup. */
export async function connectDB(): Promise<void> {
  await db.execute(sql`select 1`);
  // Log the host and database name, never the full URL (it contains the password)
  const { host, pathname } = new URL(env.DATABASE_URL);
  logger.info(`PostgreSQL connected: ${host}${pathname}`);
}

/** Used by the health check. Never throws. */
export async function isDBHealthy(): Promise<boolean> {
  try {
    await db.execute(sql`select 1`);
    return true;
  } catch {
    return false;
  }
}

/** Closes every connection in the pool. Called on shutdown. */
export async function closeDB(): Promise<void> {
  await pool.end();
  logger.info("PostgreSQL connections closed");
}
