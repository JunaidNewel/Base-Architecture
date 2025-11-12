import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenuService } from './menu.service';
import { MenuController } from './menu.controller';
import { Menu } from './menu.entity'; // 👈 Make sure this path is correct
import { UserRoleMapping } from 'src/userrolemapping/user_role_mapping.entity';
import { RoleMenuMapping } from 'src/rolemenumapping/rolemenumapping.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Menu, UserRoleMapping, RoleMenuMapping])],
  controllers: [MenuController],
  providers: [MenuService],
  exports: [MenuService], // Optional if you want to use MenuService in other modules
})
export class MenuModule {}
