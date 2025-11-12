import { Module } from "@nestjs/common";
import { AuditService } from "./audit.service";
import { AuditController } from "./audit.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuditLog } from "./audit.entity";

@Module({
  imports: [TypeOrmModule.forFeature([AuditLog])], // Add entities if needed
  providers: [AuditService],
  controllers: [AuditController],
  exports: [AuditService],
})
export class AuditModule {}