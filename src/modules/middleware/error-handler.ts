
import type {
  FastifyError,
  FastifyInstance
} from "fastify";

export function registerErrorHandler(
  app: FastifyInstance
): void {

  app.setErrorHandler(
    (error: FastifyError, request, reply) => {

      request.log.error(
        {
          err: error,
          requestId: request.id
        },
        "Request failed"
      );

      const statusCode = error.statusCode ?? 500;

      return reply.status(statusCode).send({
        success: false,
        error: {
          message:
            statusCode >= 500
              ? "Internal server error"
              : error.message
        },
        requestId: request.id
      });
    }
  );
}
