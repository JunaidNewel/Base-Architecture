import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoleMaster } from './rolemaster.entity';
import { UserRoleMapping } from '../userrolemapping/user_role_mapping.entity';
import { RoleMasterService } from './rolemaster.service';
import { RoleMasterController } from './rolemaster.controller';

@Module({
  imports: [TypeOrmModule.forFeature([RoleMaster, UserRoleMapping])],
  providers: [RoleMasterService],
  controllers: [RoleMasterController],
  exports: [TypeOrmModule, RoleMasterService],
})
export class RoleMasterModule {}