import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserRoleMappingController } from './userrolemapping.controller';
import { RoleMasterService } from './userrolemapping.service';
import { RoleMaster } from 'src/rolemaster/rolemaster.entity';
import { UserRoleMapping } from './user_role_mapping.entity';
import { UserMaster } from 'src/usermaster/usermaster.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([RoleMaster, UserRoleMapping, UserMaster]),
  ],
  controllers: [UserRoleMappingController],
  providers: [RoleMasterService],
  exports: [RoleMasterService],
})
export class UserRoleMappingModule {}
