import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoleMenuService } from './rolemenumapping.service';
import { RoleMenuController } from './rolemenumapping.controller';
import { RoleMenuMapping } from './rolemenumapping.entity';
import { RoleMaster } from 'src/rolemaster/rolemaster.entity';
import { Menu } from 'src/menu/menu.entity'; 
@Module({
  imports: [TypeOrmModule.forFeature([RoleMenuMapping, RoleMaster, Menu])],
  controllers: [RoleMenuController],
  providers: [RoleMenuService],
})
export class RolemenumappingModule {}
