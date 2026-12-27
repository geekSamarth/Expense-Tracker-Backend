import type { Response } from "express";
import type { ApiSuccess } from "@expense/shared";

export function sendSuccess<T>(res: Response, data: T, statusCode = 200) {
  const body: ApiSuccess<T> = { ok: true, data };
  res.status(statusCode).json(body);
}
