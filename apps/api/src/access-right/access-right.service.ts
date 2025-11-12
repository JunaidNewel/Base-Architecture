import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { LobMaster } from './entity/lob_master';
import { UserLobMapping } from './entity/user_lob_mapping';
import { UserRoleMapping } from 'src/userrolemapping/user_role_mapping.entity';
import { RoleMaster } from 'src/rolemaster/rolemaster.entity';
import { AccessRightsMaster } from './entity/access_rights_master';
import { UpdateAccessRightsDto } from './dto/update-access-rights.dto';

@Injectable()
export class AccessRightService {
  constructor(
    @InjectRepository(LobMaster)
    private readonly lobRepo: Repository<LobMaster>,

    @InjectRepository(UserLobMapping)
    private readonly userLobRepo: Repository<UserLobMapping>,

    @InjectRepository(RoleMaster)
    private readonly roleRepo: Repository<RoleMaster>,

    @InjectRepository(UserRoleMapping)
    private readonly userRoleRepo: Repository<UserRoleMapping>,

    @InjectRepository(AccessRightsMaster)
    private readonly accessRightsRepo: Repository<AccessRightsMaster>,
  ) { }

  async getAllLobs() {
    try {
      const records = await this.lobRepo.find({
        select: ['id', 'name'],
        where: { is_active: 1 },
        order: { id: 'ASC' },
      });

      if (!records || records.length === 0) {
        throw new Error('No active LOBs found');
      }
      return records;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async getAllAccessRights() {
    try {
      const data = await this.accessRightsRepo
        .createQueryBuilder('access')
        .leftJoinAndSelect('menu_master', 'menu', 'access.menu_id = menu.id')
        .select([
          'access.role_id',
          'access.menu_id',
          'access.read_only',
          'access.add_preview',
          'access.edit_save',
          'access.delete_export',
          'access.execute_print',
          'menu.id',
          'menu.title',
          'menu.group',
        ])
        .getRawMany();

      const formatted = data.map((item) => ({
        role_id: item.access_role_id,
        menu_id: item.access_menu_id,
        title: item.menu_title,
        group: item.menu_group,
        read_only: item.access_read_only,
        add_preview: item.access_add_preview,
        edit_save: item.access_edit_save,
        delete_export: item.access_delete_export,
        execute_print: item.access_execute_print,
      }));

      return formatted;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async getUserLobs(user_id: number) {
    try {
      const assigned = await this.userLobRepo.find({
        where: { user_id, is_active: 1 },
      });

      const assignedIds = assigned.map((i) => i.lob_id);

      const assignedLobs =
        assignedIds.length > 0
          ? await this.lobRepo.find({
            select: ['id', 'name'],
            where: { id: In(assignedIds) },
          })
          : [];

      const available = await this.lobRepo
        .createQueryBuilder('lob')
        .select(['lob.id', 'lob.name'])
        .where('lob.is_active = :active', { active: 1 })
        .andWhere(
          assignedIds.length ? 'lob.id NOT IN (:...ids)' : '1=1',
          assignedIds.length ? { ids: assignedIds } : {},
        )
        .orderBy('lob.id', 'ASC')
        .getMany();

      return {
        assigned: assignedLobs,
        available,
      };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async getUserRoles(user_id: number) {
    try {
      const assignedRoles = await this.userRoleRepo.find({
        where: { user_id, is_active: 1 },
      });

      const roleIds = assignedRoles.map((r) => r.role_id);

      const assigned =
        roleIds.length > 0
          ? await this.roleRepo
            .find({
              select: ['id', 'role_name'],
              where: { id: In(roleIds), is_active: 1 },
            })
            .then((list) =>
              list.map((item) => ({
                id: item.id,
                name: item.role_name,
              })),
            )
          : [];

      const available = await this.roleRepo
        .createQueryBuilder('role')
        .select(['role.id', 'role.role_name'])
        .where('role.is_active = :active', { active: 1 })
        .andWhere(
          roleIds.length ? 'role.id NOT IN (:...ids)' : '1=1',
          roleIds.length ? { ids: roleIds } : {},
        )
        .orderBy('role.id', 'ASC')
        .getMany()
        .then((list) =>
          list.map((item) => ({
            id: item.id,
            name: item.role_name,
          })),
        );

      return {
        assigned,
        available,
      };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }




  async updateAccessRights(role_id: number, updateDtos: UpdateAccessRightsDto[]) {
    try {
      const existingRecords = await this.accessRightsRepo.find({ where: { role_id } });
      if (!existingRecords.length) {
        throw new NotFoundException(`No access rights found for role_id ${role_id}`);
      }

      const allowedFields = [
        'menu_id',
        'read_only',
        'add_preview',
        'edit_save',
        'delete_export',
        'execute_print',
        'modified_by',
      ];

      // Loop through all updates
      for (const dto of updateDtos) {
        const filteredDto: Partial<UpdateAccessRightsDto> = {};
        for (const key in dto) {
          if (allowedFields.includes(key)) {
            filteredDto[key] = dto[key];
          }
        }

        if (filteredDto.menu_id != null) {
          await this.accessRightsRepo.update(
            { role_id, menu_id: filteredDto.menu_id },
            filteredDto,
          );
        }
      }

      const updatedRecords = await this.accessRightsRepo.find({ where: { role_id } });
      return updatedRecords;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }







  async getAccessRightsByRole(role_id: number) {
    try {
      const data = await this.accessRightsRepo
        .createQueryBuilder('access')
        .leftJoinAndSelect('menu_master', 'menu', 'access.menu_id = menu.id')
        .select([
          'access.role_id',
          'access.menu_id',
          'access.read_only',
          'access.add_preview',
          'access.edit_save',
          'access.delete_export',
          'access.execute_print',
          'menu.id',
          'menu.title',
          'menu.group',
        ])
        .where('access.role_id = :role_id', { role_id })
        .getRawMany();

      const formatted = data.map((item) => ({
        role_id: item.access_role_id,
        menu_id: item.access_menu_id,
        title: item.menu_title,
        group: item.menu_group,
        read_only: item.access_read_only,
        add_preview: item.access_add_preview,
        edit_save: item.access_edit_save,
        delete_export: item.access_delete_export,
        execute_print: item.access_execute_print,
      }));

      return formatted;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }
}
