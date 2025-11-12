import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { MenuService } from './menu.service';
import { CreateSidebarMenuDto } from './dto/create-menu.dto';
import { UpdateSidebarMenuDto } from './dto/update-menu.dto';

@Controller('sidebar-menu')
export class MenuController {
  constructor(private readonly service: MenuService) {}

@Get('user-menus')
async getMenusForUser(@Query('userId') userId: string) {
  return this.service.findMenusByUserId(+userId);
}

  @Post()
  create(@Body() dto: CreateSidebarMenuDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateSidebarMenuDto) {
    return this.service.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }
}
