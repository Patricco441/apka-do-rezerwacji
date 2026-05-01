import { Injectable } from "@nestjs/common";

import type { HealthResponse } from "@booking-saas/contracts";

@Injectable()
export class AppService {
  public getHealth(): HealthResponse {
    return {
      service: "booking-saas-api",
      status: "ok",
      timestamp: new Date().toISOString()
    };
  }
}
