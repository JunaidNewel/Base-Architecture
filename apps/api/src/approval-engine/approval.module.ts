import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApprovalEngineService } from './approval.service';
import { ApprovalEngineController } from './approval.controller';
import { StepRoleMapping } from './step_role_mapping.entity';

@Module({
  imports: [TypeOrmModule.forFeature([StepRoleMapping])],
  providers: [ApprovalEngineService],
  controllers: [ApprovalEngineController],
  exports: [ApprovalEngineService],
})
export class ApprovalEngineModule {}
