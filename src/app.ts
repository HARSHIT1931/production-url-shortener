import fastify from "fastify";
import { registerErrorHandler } from "./modules/middleware/error-handler.js";
import { healthRoutes } from "./modules/health/health.routes.js";
import { env } from "./config/env.js";

export function buildApp(){
  const app = fastify({
    logger: {
      level: env.NODE_ENV === "production" ? "info": "debug",
      redact: {
        paths: [
          "req.headers.authorization",
          "req.headers.cookie",
          "password",
          "passwordHash",
          "req.body.password"
        ],
        censor: "[REDACTED]"
      }
    },

    requestIdHeader: "x-request-id",
    disableRequestLogging: false
  });

  //Register centralized Error handler
  registerErrorHandler(app);

  //Register application Routes
  app.register(healthRoutes);

  return app;
}