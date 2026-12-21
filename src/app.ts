import fastify from "fastify";
import { registerErrorHandler } from "./modules/middleware/error-handler.js";
import { healthRoutes } from "./modules/health/health.routes.js";


export function buildApp(){
  const app = fastify({
    logger: {
      level: "info"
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