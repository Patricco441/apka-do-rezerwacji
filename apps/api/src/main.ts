import { Logger } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";

import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors: {
      origin: process.env.API_CORS_ORIGIN ?? true,
      credentials: true
    }
  });

  const port = Number(process.env.PORT ?? "8080");

  await app.listen(port);

  Logger.log(`API listening on port ${port}`, "Bootstrap");
}

void bootstrap();
