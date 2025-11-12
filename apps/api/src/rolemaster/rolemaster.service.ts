import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RoleMaster } from './rolemaster.entity';
import { UserRoleMapping } from '../userrolemapping/user_role_mapping.entity';

@Injectable()
export class RoleMasterService {
  constructor(
    @InjectRepository(RoleMaster)
    private readonly roleMasterRepository: Repository<RoleMaster>,
    @InjectRepository(UserRoleMapping)
    private readonly userRoleMappingRepository: Repository<UserRoleMapping>,
  ) { }

  findAllRoles() {
    return this.roleMasterRepository.find({ order: { id: 'DESC', }, });
  }

  async findRoleById(id: string) {
    try {
      const numericId = parseInt(id, 10);

      if (isNaN(numericId)) {
        throw new NotFoundException(`Invalid ID format: ${id}`);
      }

      const role = await this.roleMasterRepository.findOneBy({ id: numericId });

      if (!role) {
        throw new NotFoundException(`Role with ID ${id} not found`);
      }


      return role;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new NotFoundException(`Role with ID ${id} not found`);
    }
  }

  createRole(data: Partial<RoleMaster>) {
    const role = this.roleMasterRepository.create(data);
    return this.roleMasterRepository.save(role);
  }

  async updateRole(id: string, data: Partial<RoleMaster>) {
    try {
      const numericId = parseInt(id, 10);

      if (isNaN(numericId)) {
        throw new NotFoundException(`Invalid ID format: ${id}`);
      }

      const existingRole = await this.roleMasterRepository.findOneBy({ id: numericId });

      if (!existingRole) {
        throw new NotFoundException(`Role with ID ${id} not found`);
      }

      await this.roleMasterRepository.update(numericId, data);

      return this.roleMasterRepository.findOneBy({ id: numericId });
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new NotFoundException(`Failed to update role with ID ${id}`);
    }
  }

  async deleteRole(id: string) {
    try {
      const numericId = parseInt(id, 10);

      if (isNaN(numericId)) {
        throw new NotFoundException(`Invalid ID format: ${id}`);
      }

      const role = await this.roleMasterRepository.findOneBy({ id: numericId });

      if (!role) {
        throw new NotFoundException(`Role with ID ${id} not found`);
      }

      return this.roleMasterRepository.delete(numericId);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new NotFoundException(`Failed to delete role with ID ${id}`);
    }
  }

  findAllUserRoleMappings() {
    return this.userRoleMappingRepository.find();
  }

  createUserRoleMapping(data: Partial<UserRoleMapping>) {
    const mapping = this.userRoleMappingRepository.create(data);
    return this.userRoleMappingRepository.save(mapping);
  }

  async searchRoles(filters: { role_name?: string; role_desc?: string }) {
    const query = this.roleMasterRepository.createQueryBuilder('role');

    if (filters.role_name) {
      query.andWhere('role.role_name LIKE :role_name', {
        role_name: `%${filters.role_name}%`
      });
    }

    if (filters.role_desc) {
      query.andWhere('role.role_desc LIKE :role_desc', {
        role_desc: `%${filters.role_desc}%`
      });
    }
    return query.getMany();
  }
}

