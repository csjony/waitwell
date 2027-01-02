import "reflect-metadata";
import { type INestApplication } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import type { NestExpressApplication } from "@nestjs/platform-express";
import helmet from "helmet";
import { AppModule } from "./app.module.js";
import { CONFIG, type Config } from "./config.js";

export async function createApp(): Promise<INestApplication> {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: ["error", "warn", "log"],
    forceCloseConnections: true, // open live updates would otherwise hold up every restart; clients reconnect
  });
  const config = app.get<Config>(CONFIG);
  if (config.trustProxy) app.set("trust proxy", 1); // so rate limits see the client's IP behind a load balancer
  app.use(helmet());
  // The customer widget is embedded on other sites, so public calls come from any origin.
  // Staff calls carry a bearer token, never a cookie, so no credentials are allowed cross-site.
  app.enableCors({ origin: config.corsOrigins, credentials: false });
  app.enableShutdownHooks();
  return app;
}
