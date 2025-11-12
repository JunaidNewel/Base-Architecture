import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, Not, IsNull } from 'typeorm';
import { UserMaster } from './usermaster.entity';
import * as bcrypt from 'bcryptjs';
import {
  CreateUserDto,
  UpdateUserDto,
  SearchUserDto,
} from '../usermaster/dto/usermaster.dto';
import { UserRoleMapping } from 'src/userrolemapping/user_role_mapping.entity';

@Injectable()
export class UserMasterService {
  constructor(
    @InjectRepository(UserMaster)
    private readonly userRepo: Repository<UserMaster>,

    @InjectRepository(UserRoleMapping)
    private readonly roleMappingRepo: Repository<UserRoleMapping>,
  ) { }

  async findByEmail(email_id: string): Promise<UserMaster> {
    const user = await this.userRepo.findOne({ where: { email_id } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async findOne(user_id: number): Promise<UserMaster> {
    const user = await this.userRepo.findOne({ where: { user_id } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async assignRoles(userId: number, roleIds: number[], createdBy: string) {
    const entries = roleIds.map((role_id) => ({
      user_id: userId,
      role_id,
      is_active: 1,
      created_by: createdBy,
      created_at: new Date(),
    }));
    await this.roleMappingRepo.save(entries);
  }

  async createUser(data: Partial<CreateUserDto>): Promise<UserMaster> {
    try {
      const { lob_ids, sbu_ids, role_ids, ...userData } = data;

      const existingUser = await this.userRepo.findOne({
        where: [{ email_id: data.email_id }],
      });
      if (existingUser) {
        throw new Error('User with this email already exists');
      } else if (userData.password) {
        const saltRounds = 10;
        userData.password = await bcrypt.hash(userData.password, saltRounds);
      } else if (!userData.first_name && userData.email_id) {
        const prefix = userData.email_id.split('@')[0];
        userData.first_name = prefix.split(/[._-]/)[0];
      }

      const newUser = this.userRepo.create(userData);
      if (role_ids?.length) {
        newUser.role_id = role_ids[0];
      }
      const savedUser = await this.userRepo.save(newUser);

      return savedUser;
    } catch (error) {
      throw new Error('Failed to create user: ' + (error?.message || error));
    }
  }

  async searchUsers(searchDto: SearchUserDto): Promise<UserMaster[]> {
    try {
      const whereConditions: any = {};
      if (searchDto.first_name)
        whereConditions.first_name = Like(`%${searchDto.first_name}%`);
      if (searchDto.last_name)
        whereConditions.last_name = Like(`%${searchDto.last_name}%`);
      if (searchDto.email_id)
        whereConditions.email_id = Like(`%${searchDto.email_id}%`);
      if (searchDto.is_active !== undefined)
        whereConditions.is_active = searchDto.is_active;

      // Default filter if nothing passed
      if (Object.keys(whereConditions).length === 0) {
        whereConditions.is_active = 1;
      }

      return await this.userRepo.find({
        where: whereConditions,
        order: { created_date: 'DESC' },
      });
    } catch (error) {
      throw new Error('Failed to search users: ' + (error?.message || error));
    }
  }

  async getUserById(id: number) {
    const user = await this.userRepo
      .createQueryBuilder('user')
      .leftJoin('user_role_mapping', 'urm', 'urm.user_id = user.user_id AND urm.is_active = 1')
      .leftJoin('role_master', 'role', 'role.id = urm.role_id AND role.is_active = 1')
      .select([
        'user.user_id AS user_id',
        'user.first_name AS first_name',
        'user.email_id AS email_id',
        'user.created_date AS created_date',
        'role.id AS role_id',
        'role.role_name AS role_name',
      ])
      .where('user.user_id = :id', { id })
      .getRawOne();

    if (!user) throw new NotFoundException(`User with ID ${id} not found`);
    return user;
  }


  async updateUser(
    id: number,
    updateUserDto: Partial<UpdateUserDto>,
  ): Promise<UserMaster | null> {
    const existingUser = await this.userRepo.findOne({ where: { user_id: id } });
    if (!existingUser) {
      throw new NotFoundException('User not found');
    }

    const { role_ids, modified_by } = updateUserDto;
    if (role_ids) {
      await this.roleMappingRepo.update(
        { user_id: id },
        { is_active: 0, modified_date: new Date() },
      );
      if (role_ids.length) {
        await this.assignRoles(id, role_ids, modified_by ?? 'system');
      }
    }

    return await this.userRepo.findOne({ where: { user_id: id } });
  }

  async getAllUsersWithRoles(roleFilter?: string) {
    const query = this.userRepo
      .createQueryBuilder('user')
      .leftJoin(
        'user_role_mapping',
        'urm',
        'urm.user_id = user.user_id AND urm.is_active = 1',
      )
      .leftJoin(
        'role_master',
        'role',
        // use COALESCE to handle both cases — role from mapping or direct from user
        'role.id = COALESCE(urm.role_id, user.role_id) AND role.is_active = 1',
      )
      .select([
        'user.user_id AS user_id',
        'user.first_name AS first_name',
        'user.email_id AS email_id',
        'user.created_date AS created_date',
        'role.id AS role_id',
        'role.role_name AS role_name',
      ])
      .addSelect((subQuery) => {
        return subQuery
          .select('sbu.sbu_name')
          .from('user_sbu_mappings', 'usm')
          .leftJoin('sbu', 'sbu', 'sbu.id = usm.sbu_id AND sbu.is_active = 1')
          .where('usm.user_id = user.user_id')
          .andWhere('usm.is_active = 1')
          .limit(1);
      }, 'sbu_name')
      .where('user.is_active = 1');

    // Apply filters
    if (roleFilter) {
      const filter = roleFilter.toLowerCase();
      if (filter === 'business') {
        query.andWhere(`role.role_name ILIKE ANY (ARRAY['Business%'])`);
      } else if (filter === 'compliance') {
        query.andWhere(`role.role_name ILIKE '%Compliance%'`);
      } else if (filter === 'rofr') {
        query.andWhere(`role.role_name ILIKE '%ROFR%'`);
      }
    }

    return await query.orderBy('user.created_date', 'DESC').getRawMany();
  }

  async deleteUser(id: number): Promise<void> {
    const user = await this.getUserById(id);
    await this.userRepo.update(id, {
      is_active: 0,
      modified_date: new Date(),
    });
  }

}
