import type { ApiFailure, ErrorCode } from "@expense/shared";

type FieldErrors = NonNullable<ApiFailure["error"]["fieldErrors"]>;

/**
 * An error that is safe to show to the client.
 * Throw it anywhere; the error middleware turns it into an ApiFailure response.
 */
export class ApiError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: ErrorCode,
    message: string,
    public readonly fieldErrors?: FieldErrors
  ) {
    super(message);
    this.name = "ApiError";
  }

  static badRequest(message = "Bad request") {
    return new ApiError(400, "BAD_REQUEST", message);
  }
  static unauthorized(message = "Authentication required") {
    return new ApiError(401, "UNAUTHORIZED", message);
  }
  static forbidden(message = "You do not have access to this resource") {
    return new ApiError(403, "FORBIDDEN", message);
  }
  static notFound(message = "Resource not found") {
    return new ApiError(404, "NOT_FOUND", message);
  }
  static conflict(message = "Resource already exists") {
    return new ApiError(409, "CONFLICT", message);
  }
  static serviceUnavailable(message = "Service temporarily unavailable") {
    return new ApiError(503, "SERVICE_UNAVAILABLE", message);
  }
}
