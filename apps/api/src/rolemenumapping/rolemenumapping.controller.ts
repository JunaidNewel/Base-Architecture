import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { RoleMenuService } from './rolemenumapping.service';
import { UpdateRoleMenuDto } from './dto/create-role-menu.dto.ts';

@Controller('role-menu')
export class RoleMenuController {
  constructor(private readonly service: RoleMenuService) {}

  @Post('role-menu-mapping')
  updateRoleMenuMapping(@Body() dto: UpdateRoleMenuDto) {
    return this.service.assignMenusToRole(dto);
  }

  @Get(':roleId')
  async getMenus(@Param('roleId', ParseIntPipe) roleId: number) {
    const menuIds = await this.service.getMenusForRole(roleId);
    return menuIds; // or { roleId, menuIds } if frontend expects wrapped response
  }
}
