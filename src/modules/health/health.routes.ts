import type { FastifyInstance } from "fastify";
import { NotFoundError } from "../../shared/errors/http-errors.js";

export async function healthRoutes(
  app: FastifyInstance
): Promise<void> {
  app.get("/health",async()=>{
    return {
      success:true,
      message: "URL Shortner API is running",
      timeStamp: new Date().toISOString()
    }
  });

  app.get("/test-error",async()=>{
    throw new NotFoundError("Test URL not found");
  });

  app.get("/test-internal-error",async()=>{
    throw new Error("Database connection details");
  });
}