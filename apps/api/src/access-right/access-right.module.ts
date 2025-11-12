import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuditModule } from 'src/auditLog/audit.module';
import { LobMaster } from './entity/lob_master';
import { UserLobMapping } from './entity/user_lob_mapping';
import { AccessRightService } from './access-right.service';
import { AccessRightController } from './access-right.controller';
import { RoleMaster } from 'src/rolemaster/rolemaster.entity';
import { UserRoleMapping } from 'src/userrolemapping/user_role_mapping.entity';
import { AccessRightsMaster } from './entity/access_rights_master';

@Module({
  imports: [
    TypeOrmModule.forFeature([ LobMaster, UserLobMapping, RoleMaster, UserRoleMapping, AccessRightsMaster]),
    AuditModule,
  ],
  providers: [AccessRightService],
  controllers: [AccessRightController],
  exports: [AccessRightService],
})
export class AccessRightModule {}
