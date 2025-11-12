import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { ErrorLogs } from './T_Error_Logs.entity';
import { AuditModule } from 'src/auditLog/audit.module';
import { ErrorLogService } from './errorLog.service';
import { ErrorLogController } from './errorLog.controller';

@Module({
  imports: [
    AuditModule,
    TypeOrmModule.forFeature([ErrorLogs]),
    ConfigModule,
  ],
  providers: [ErrorLogService],
  controllers: [ErrorLogController],
  exports: [ErrorLogService], // <-- Important so other modules can use it
})
export class ErrorLogModule {}
