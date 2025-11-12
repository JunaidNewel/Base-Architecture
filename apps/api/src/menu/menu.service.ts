import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Menu } from './menu.entity';
import { CreateSidebarMenuDto } from './dto/create-menu.dto';
import { UpdateSidebarMenuDto } from './dto/update-menu.dto';
import { UserRoleMapping } from 'src/userrolemapping/user_role_mapping.entity';
import { RoleMenuMapping } from 'src/rolemenumapping/rolemenumapping.entity';

@Injectable()
export class MenuService {
  constructor(
    @InjectRepository(Menu)
    private readonly menuRepo: Repository<Menu>,

    @InjectRepository(UserRoleMapping)
    private readonly userRoleRepo: Repository<UserRoleMapping>,

    @InjectRepository(RoleMenuMapping)
    private readonly roleMenuRepo: Repository<RoleMenuMapping>,
  ) {}

  create(dto: CreateSidebarMenuDto) {
    const menu = this.menuRepo.create(dto);
    return this.menuRepo.save(menu);
  }

  async findMenusByUserId(userId: number): Promise<Menu[]> {
    const userRoles = await this.userRoleRepo.find({
      where: { user_id: userId, is_active: 1 },
    });

    const roleIds = userRoles.map((r) => r.role_id);
    if (roleIds.length === 0) return [];

    const roleMenuMappings = await this.roleMenuRepo.find({
      where: { role: In(roleIds), is_active: 1 },
      relations: ['menu'],
    });

    const menus = roleMenuMappings
      .map((mapping) => mapping.menu)
      .filter((menu) => menu.is_active);

    return menus.sort((a, b) => a.display_order - b.display_order);
  }

  findAll() {
    return this.menuRepo.find({
      order: { display_order: 'ASC' },
    });
  }

  findOne(id: number) {
    return this.menuRepo.findOne({
      where: { id },
    });
  }

  async update(id: number, dto: UpdateSidebarMenuDto) {
    await this.menuRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    return this.menuRepo.delete(id);
  }
}
