import { env } from "node:process";
import { buildApp } from "./app.js";


const app = buildApp();

const startServer = async(): Promise<void> => {
  try{
    await app.listen({
      port: Number(env.PORT) || 3300,
      host: env.HOST
    });

    app.log.info(
      `Server running on ${env.HOST}: ${env.PORT}`
    )
  }catch(error){
    app.log.error(error);
    await app.close();
    process.exit(1);
  }
}

const shutdown = async (signal: string): Promise<void>=>{
  app.log.info(`${signal} received.Shutting Down...`);
  try{
    await app.close();
    process.exit(0);
  }catch(error){
    app.log.error(error);
    process.exit(1);
  }
};

process.once("SIGINT",()=> void shutdown("SIGINT"));
process.once("SIGTERM", ()=> void shutdown("SIGTERM"));

await startServer();