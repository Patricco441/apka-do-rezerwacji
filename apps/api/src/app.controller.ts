import { Controller, Get } from "@nestjs/common";

import type { HealthResponse } from "@booking-saas/contracts";

import { AppService } from "./app.service";

@Controller()
export class AppController {
  public constructor(private readonly appService: AppService) {}

  @Get()
  public getRoot(): HealthResponse {
    return this.appService.getHealth();
  }

  @Get("health")
  public getHealth(): HealthResponse {
    return this.appService.getHealth();
  }
}
