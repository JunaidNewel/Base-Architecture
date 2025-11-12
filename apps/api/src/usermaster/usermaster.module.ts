import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserMasterService } from '../usermaster/usermaster.service';
import { UserMasterController } from '../usermaster/usermaster.controller';
import { UserMaster } from './usermaster.entity';
import { AuditModule } from 'src/auditLog/audit.module';
import { UserRoleMapping } from 'src/userrolemapping/user_role_mapping.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserMaster, UserRoleMapping]),AuditModule],
  controllers: [UserMasterController],
  providers: [UserMasterService],
  exports:[UserMasterService]
})
export class UsermasterModule {}
 