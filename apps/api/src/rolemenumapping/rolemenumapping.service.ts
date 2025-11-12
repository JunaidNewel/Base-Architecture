import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RoleMenuMapping } from './rolemenumapping.entity';
import { Repository } from 'typeorm';
import { CreateRoleMenuDto } from './dto/create-role-menu.dto.ts';

@Injectable()
export class RoleMenuService {
  constructor(
    @InjectRepository(RoleMenuMapping)
    private readonly repo: Repository<RoleMenuMapping>,
  ) {}

  async assignMenusToRole(dto: CreateRoleMenuDto): Promise<RoleMenuMapping[]> {
    const { roleId, menuIds } = dto;

    // Delete old mappings
    await this.repo.delete({ role: { id: roleId } });

    // Insert new mappings
    const mappings = menuIds.map((menuId) =>
      this.repo.create({
        role: { id: roleId },
        menu: { id: menuId },
        is_active: 1,
      }),
    );

    return await this.repo.save(mappings);
  }

  async getMenusForRole(roleId: number): Promise<number[]> {
    const mappings = await this.repo.find({
      where: { role: { id: roleId }, is_active: 1 },
      relations: ['menu'],
    });

    return mappings.map((mapping) => mapping.menu.id);
  }
}
