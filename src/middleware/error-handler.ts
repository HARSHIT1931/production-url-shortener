import type { FastifyError, FastifyInstance } from "fastify";
import { AppError } from "../shared/errors/app-error.js";

export function registerErrorHandler(
  app: FastifyInstance
): void {

  app.setErrorHandler((error: FastifyError, request, reply) => {

    const isAppError = error instanceof AppError;

    const statusCode = isAppError
      ? error.statusCode
      : error.statusCode !== undefined &&
          error.statusCode >= 400 &&
          error.statusCode < 500
        ? error.statusCode
        : 500;

    const errorCode = isAppError
      ? error.code
      : statusCode === 500
        ? "INTERNAL_SERVER_ERROR"
        : "REQUEST_ERROR";

    const message = isAppError
      ? error.message
      : statusCode === 500
        ? "Internal server error"
        : error.message;

    request.log.error(
      {
        err: error,
        requestId: request.id,
        statusCode,
        errorCode
      },
      "Request failed"
    );

    return reply.status(statusCode).send({
      success: false,
      error: {
        code: errorCode,
        message
      },
      requestId: request.id
    });
  });
}
