import { Module } from "@nestjs/common";
import { HealthController } from "./health.controller.js";
import { QueueModule } from "./queue.module.js";
import { TrpcModule } from "./trpc.module.js";

@Module({ imports: [QueueModule, TrpcModule], controllers: [HealthController] })
export class AppModule {}
