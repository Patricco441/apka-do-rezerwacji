import { Module } from "@nestjs/common";

import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { AppointmentsModule } from "./appointments/appointments.module";
import { AuthModule } from "./auth/auth.module";
import { AvailabilityModule } from "./availability/availability.module";
import { CalendarSyncModule } from "./calendar-sync/calendar-sync.module";
import { CustomersModule } from "./customers/customers.module";
import { InternalTasksModule } from "./internal-tasks/internal-tasks.module";
import { NotificationsModule } from "./notifications/notifications.module";
import { OrganizationsModule } from "./organizations/organizations.module";
import { ReportsModule } from "./reports/reports.module";
import { ServicesModule } from "./services/services.module";
import { StaffModule } from "./staff/staff.module";
import { TenancyModule } from "./tenancy/tenancy.module";
import { WebhooksModule } from "./webhooks/webhooks.module";

@Module({
  imports: [
    AuthModule,
    TenancyModule,
    OrganizationsModule,
    StaffModule,
    ServicesModule,
    AvailabilityModule,
    CustomersModule,
    AppointmentsModule,
    NotificationsModule,
    CalendarSyncModule,
    ReportsModule,
    WebhooksModule,
    InternalTasksModule
  ],
  controllers: [AppController],
  providers: [AppService]
})
export class AppModule {}
