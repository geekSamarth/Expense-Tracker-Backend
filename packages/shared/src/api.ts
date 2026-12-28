/**
 * The response contract shared by the API and the web app.
 * Every endpoint returns either ApiSuccess<T> or ApiFailure.
 */

export const ERROR_CODES = [
  "VALIDATION_ERROR",
  "BAD_REQUEST",
  "UNAUTHORIZED",
  "FORBIDDEN",
  "NOT_FOUND",
  "CONFLICT",
  "INTERNAL_ERROR",
  "SERVICE_UNAVAILABLE",
] as const;

export type ErrorCode = (typeof ERROR_CODES)[number];

export interface ApiSuccess<T> {
  ok: true;
  data: T;
}

export interface ApiFailure {
  ok: false;
  error: {
    code: ErrorCode;
    message: string;
    /** Per-field messages, e.g. { email: ["Enter a valid email"] } */
    fieldErrors?: Record<string, string[] | undefined>;
  };
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;
