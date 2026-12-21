import type { FastifyInstance } from "fastify";
import { timeStamp } from "node:console";
import { success } from "zod";

export async function healthRoutes(
  app: FastifyInstance
): Promise<void> {
  app.get("/health",async()=>{
    return {
      success:true,
      message: "URL Shortner API is running",
      timeStamp: new Date().toISOString()
    }
  })
}