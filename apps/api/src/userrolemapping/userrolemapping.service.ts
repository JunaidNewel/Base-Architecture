import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In, Like } from 'typeorm'; // Import Like for partial matching
import { UserRoleMapping } from '../userrolemapping/user_role_mapping.entity';
import { RoleMaster } from 'src/rolemaster/rolemaster.entity';
import { UserMaster } from 'src/usermaster/usermaster.entity';
import {
  CreateUserRoleMappingDto,
  UpdateUserRoleMappingDto,
} from './dto/userrolemapping.dto';
 
@Injectable()
export class RoleMasterService {
  searchUserRoleMappings(query: any) {
    throw new Error('Method not implemented.');
  }
  constructor(
    @InjectRepository(RoleMaster)
    private roleMasterRepository: Repository<RoleMaster>,
    @InjectRepository(UserRoleMapping)
    private userRoleMappingRepository: Repository<UserRoleMapping>,
    @InjectRepository(UserMaster)
    private userMasterRepository: Repository<UserMaster>,
  ) {}
 
  // async getUserRoleMappingByUserId(userId: number) {
  //   try {
  //     const user = await this.userRoleMappingRepository.find({
  //       where: { user_id: userId, is_active: 1 },
  //     });
  //     console.log('user:', user);
  //     return { data: user };
  //   } catch (error) {
  //     console.error('Error fetching user role mappings by user ID:', error);
  //     throw new Error('Failed to fetch user role mappings by user ID');
  //   }
  // }

  async deleteAllMappingsByUserId(userId: number): Promise<void> {
    await this.userRoleMappingRepository.delete({ user_id: userId });
  }
  async getUserRoleMappingByUserId(userId: number) {
    try {
      const mappings = await this.userRoleMappingRepository
        .createQueryBuilder('mapping')
        .leftJoin('role_master', 'role', 'role.id = mapping.role_id')
        .select([
          'mapping.id as id',
          'mapping.user_id as user_id',
          'mapping.role_id as role_id',
          // 'role.role_name as role_name',
          'role.role_desc as role_desc',
        ])
        .where('mapping.user_id = :userId', { userId })
        .andWhere('mapping.is_active = :isActive', { isActive: 1 })
        .getRawMany();
 
      return {
        message: 'Roles fetched successfully',
        data: mappings,
      };
    } catch (error) {
      console.error('Error fetching roles by user ID:', error);
      throw new Error('Failed to fetch roles by user ID');
    }
  }
 
  async getUserRoleMappingDetailsById(id: string) {
    try {
      const mapping = await this.userRoleMappingRepository.findOne({
        where: { id: Number(id), is_active: 1 },
      });
 
      if (!mapping) return null;
 
      const user = await this.userMasterRepository.findOne({
        where: { user_id: mapping.user_id },
      });
 
      const role = await this.roleMasterRepository.findOne({
        where: { id: mapping.role_id },
      });
 
      return {
        ...mapping,
        user_name: user ? `${user.first_name} ${user.last_name}` : '',
        email_id: user?.email_id || '',
        // role_name: role?.role_name || '',
        role_desc: role?.role_desc || '',
      };
    } catch (error) {
      console.error('Error fetching mapping details by ID:', error);
      throw new Error('Failed to fetch mapping details by ID');
    }
  }

  async getUsersForDropdown(): Promise<any[]> {
    // Replace with real query to fetch users (with `user_id`, `full_name`, etc.)
    return this.userMasterRepository.find({ where: { is_active: 1 } });
  }

  async getRolesForDropdown(): Promise<any[]> {
    // Replace with real query to fetch roles (with `id`, `role_name`, etc.)
    return this.roleMasterRepository.find({ where: { is_active: 1 } });
  }

  // async getRolesForDropdown() {
  //   try {
  //     const roles = await this.roleMasterRepository
  //       .createQueryBuilder('role')
  //       .select([
  //         'role.id as id',
  //         'role.role_name as role_name',
  //         'role.role_desc as role_desc',
  //       ])
  //       .where('role.is_active = :isActive', { isActive: 1 })
  //       .orderBy('role.role_name', 'ASC')
  //       .getRawMany();

  //     return roles;
  //   } catch (error) {
  //     console.error('Error fetching roles for dropdown:', error);
  //     throw new Error('Failed to fetch roles for dropdown');
  //   }
  // }

  async createMultipleUserRoleMappings(createMultipleDto: {
    user_id: number;
    role_ids: number[];
    is_active?: number;
    created_by: string;
  }) {
    try {
      const user = await this.userMasterRepository.findOne({
        where: { user_id: createMultipleDto.user_id, is_active: 1 },
      });
 
      if (!user) {
        throw new NotFoundException('User not found or inactive');
      }
 
      const roles = await this.roleMasterRepository.findByIds(
        createMultipleDto.role_ids,
      );
      if (roles.length !== createMultipleDto.role_ids.length) {
        throw new NotFoundException('One or more roles not found');
      }
 
      // Find already assigned roles
      const alreadyAssigned = await this.userRoleMappingRepository.find({
        where: {
          user_id: createMultipleDto.user_id,
          role_id: In(createMultipleDto.role_ids),
          is_active: 1,
        },
      });
      const alreadyAssignedRoleIds = alreadyAssigned.map((m) => m.role_id);
      const newRoleIds = createMultipleDto.role_ids.filter(
        (id) => !alreadyAssignedRoleIds.includes(id),
      );
 
      if (newRoleIds.length === 0) {
        throw new Error('All selected roles are already assigned to the user');
      }
 
      const mappings = newRoleIds.map((roleId) => ({
        user_id: createMultipleDto.user_id,
        role_id: roleId,
        is_active: createMultipleDto.is_active || 1,
        created_by: createMultipleDto.created_by,
        created_date: new Date(),
        modified_date: new Date(),
        modified_by: createMultipleDto.created_by,
      }));
 
      const savedMappings = await this.userRoleMappingRepository.save(mappings);
      return savedMappings;
    } catch (error) {
      console.error('Error creating multiple user role mappings:', error);
      throw error;
    }
  }
 
  async createUserRoleMapping(
    createUserRoleMappingDto: CreateUserRoleMappingDto,
  ) {
    try {
      const user = await this.userMasterRepository.findOne({
        where: { user_id: createUserRoleMappingDto.user_id, is_active: 1 },
      });
 
      if (!user) {
        throw new NotFoundException('User not found or inactive');
      }
 
      const role = await this.roleMasterRepository.findOne({
        where: { id: createUserRoleMappingDto.role_id },
      });
 
      if (!role) {
        throw new NotFoundException('Role not found');
      }
 
      const existingMapping = await this.userRoleMappingRepository.findOne({
        where: {
          user_id: createUserRoleMappingDto.user_id,
          role_id: createUserRoleMappingDto.role_id,
          is_active: 1,
        },
      });
 
      if (existingMapping) {
        throw new Error('User role mapping already exists');
      }
 
      const userRoleMapping = this.userRoleMappingRepository.create({
        ...createUserRoleMappingDto,
        is_active: createUserRoleMappingDto.is_active || 1,
        created_date: new Date(),
        modified_date: new Date(),
        modified_by: createUserRoleMappingDto.created_by,
      });
 
      const savedMapping =
        await this.userRoleMappingRepository.save(userRoleMapping);
      return savedMapping;
    } catch (error) {
      console.error('Error creating user role mapping:', error);
      throw error;
    }
  }
 
  s;
 
  async findAllUserRoleMappings(userName?: string, roleName?: string) {
    try {
      console.log('Fetching user role mappings with filters:', {
        userName,
        roleName,
      });
      ``;
      const queryBuilder = this.userRoleMappingRepository
        .createQueryBuilder('mapping')
        .leftJoin('usermaster', 'user', 'user.user_id = mapping.user_id')
        .leftJoin('rolemaster', 'role', 'role.id = mapping.role_id')
        .select([
          'mapping.id as id',
          'mapping.user_id as user_id',
          'mapping.role_id as role_id',
          'mapping.is_active as is_active',
          'mapping.created_by as created_by',
          'mapping.created_date as created_date',
          'mapping.modified_by as modified_by',
          'mapping.modified_date as modified_date',
          'CONCAT(user.first_name, " ", user.last_name) as user_name',
          'user.user_code as user_code',
          'user.email_id as email_id',
          'role.role_name as role_name',
          'role.role_desc as role_desc',
        ])
        .where('mapping.is_active = :isActive', { isActive: 1 });
 
      if (userName) {
        queryBuilder.andWhere(
          'CONCAT(user.first_name, " ", user.last_name) LIKE :userName',
          { userName: `%${userName}%` },
        );
      }
      if (roleName) {
        queryBuilder.andWhere('role.role_name LIKE :roleName', {
          roleName: `%${roleName}%`,
        });
      }
 
      queryBuilder.orderBy('mapping.created_date', 'DESC');
 
      const mappings = await queryBuilder.getRawMany();
 
      return mappings;
    } catch (error) {
      console.error('Error fetching user role mappings:', error);
      throw new Error('Failed to fetch user role mappings');
    }
  }
 
  async findUserRoleMappingById(id: string) {
    try {
      const mapping = await this.userRoleMappingRepository
        .createQueryBuilder('mapping')
        .leftJoin('usermaster', 'user', 'user.user_id = mapping.user_id')
        .leftJoin('rolemaster', 'role', 'role.id = mapping.role_id')
        .select([
          'mapping.id as id',
          'mapping.user_id as user_id',
          'mapping.role_id as role_id',
          'mapping.is_active as is_active',
          'mapping.created_by as created_by',
          'mapping.created_date as created_date',
          'mapping.modified_by as modified_by',
          'mapping.modified_date as modified_date',
          'CONCAT(user.first_name, " ", user.last_name) as user_name',
          'user.user_code as user_code',
          'user.email_id as email_id',
          'role.role_name as role_name',
          'role.role_desc as role_desc',
        ])
        .where('mapping.id = :id', { id })
        .getRawOne();
 
      return mapping;
    } catch (error) {
      console.error('Error fetching user role mapping by ID:', error);
      throw new Error('Failed to fetch user role mapping');
    }
  }
 
  async updateUserRoleMapping(
    id: string,
    UpdateUserRoleMappingDto: UpdateUserRoleMappingDto,
  ) {
    try {
      const mapping = await this.userRoleMappingRepository.findOne({
        where: { id: parseInt(id) },
      });
 
      if (!mapping) {
        throw new NotFoundException('User role mapping not found');
      }
 
      if (UpdateUserRoleMappingDto.user_id) {
        const user = await this.userMasterRepository.findOne({
          where: { user_id: UpdateUserRoleMappingDto.user_id, is_active: 1 },
        });
 
        if (!user) {
          throw new NotFoundException('User not found or inactive');
        }
      }
 
      if (UpdateUserRoleMappingDto.role_id) {
        const role = await this.roleMasterRepository.findOne({
          where: { id: UpdateUserRoleMappingDto.role_id },
        });
 
        if (!role) {
          throw new NotFoundException('Role not found');
        }
      }
 
      const updatedMapping = await this.userRoleMappingRepository.save({
        ...mapping,
        ...UpdateUserRoleMappingDto,
        modified_date: new Date(),
      });
 
      return updatedMapping;
    } catch (error) {
      console.error('Error updating user role mapping:', error);
      throw error;
    }
  }
  async deleteUserRoleMapping(id: string) {
    try {
      const mapping = await this.userRoleMappingRepository.findOne({
        where: { id: parseInt(id) },
      });
 
      if (!mapping) {
        throw new NotFoundException('User role mapping not found');
      }
 
      const deletedMapping = await this.userRoleMappingRepository.save({
        ...mapping,
        is_active: 0,
        modified_date: new Date(),
      });
 
      return deletedMapping;
    } catch (error) {
      console.error('Error deleting user role mapping:', error);
      throw error;
    }
  }
  async filterUserRoleMappingsByIds(filters: {
    user_id?: number;
    role_id?: number;
  }) {
    try {
      const { user_id, role_id } = filters;
 
      const query = this.userRoleMappingRepository
        .createQueryBuilder('mapping')
        .where('mapping.is_active = :isActive', { isActive: 1 });
 
      if (user_id && !isNaN(user_id)) {
        query.andWhere('mapping.user_id = :user_id', { user_id });
      }
 
      if (role_id && !isNaN(role_id)) {
        query.andWhere('mapping.role_id = :role_id', { role_id });
      }
 
      const results = await query
        .orderBy('mapping.created_date', 'DESC')
        .getMany(); // not getRawMany
      return results;
    } catch (error) {
      console.error('Error filtering user role mappings:', error);
      throw new Error('Failed to filter user role mappings');
    }
  }
}