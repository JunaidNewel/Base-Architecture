import { Controller, Get, Post, Put, Body, Param, Query } from '@nestjs/common';
import { RoleMasterService } from './rolemaster.service';
import { CreateRoleDto, UpdateRoleDto } from './dto/role.dto';

@Controller('role-master')
export class RoleMasterController {
  constructor(private readonly roleMasterService: RoleMasterService) { }

  @Get()
  async getAllRoles() {
    try {
      const roles = await this.roleMasterService.findAllRoles();
      return { message: 'All roles fetched successfully', data: roles, };
    } catch (error) {
      return { message: 'Failed to fetch roles', error: error?.message || error, };
    }
  }

  @Post()
  async createRole(@Body() createRoleDto: CreateRoleDto) {
    try {
      const result = await this.roleMasterService.createRole(createRoleDto);
      console.log('[createRole] Role successfully created:', result);

      return {
        id: result.id,
        message: 'Role created successfully',
        data: result,
      };
    } catch (error) {
      console.log('[createRole] Error occurred:', error?.message || error);
      return {
        message: 'Failed to create role',
        error: error?.message || error,
      };
    }
  }

  // Put specific routes BEFORE parameterized routes
  @Get('search')
  async searchRoles(@Query() query: { role_name?: string; role_desc?: string }) {
    console.log('[searchRoles] Received GET search request with query:', query);
    try {
      const roles = await this.roleMasterService.searchRoles(query);
      console.log('[searchRoles] Found roles:', roles.length);
      return roles;
    } catch (error) {
      console.log('[searchRoles] Error occurred:', error?.message || error);
      return {
        message: 'Failed to search roles',
        error: error?.message || error,
      };
    }
  }

  @Get(':id')
  async getRoleById(@Param('id') id: string) {
    console.log('[getRoleById] Received GET request for ID:', id);

    try {
      const result = await this.roleMasterService.findRoleById(id);

      if (!result) {
        return {
          message: 'Role not found',
          data: null,
        };
      }

      return {
        message: 'Role found successfully',
        data: result,
      };
    } catch (error) {
      console.log('[getRoleById] Error occurred:', error?.message || error);
      return {
        message: 'Failed to get role',
        error: error?.message || error,
      };
    }
  }

  @Put(':id')
  async updateRole(@Param('id') id: string, @Body() updateRoleDto: UpdateRoleDto) {
    console.log('[updateRole] Received PUT request for ID:', id);
    console.log('[updateRole] Request body:', updateRoleDto);

    try {
      const result = await this.roleMasterService.updateRole(id, updateRoleDto);
      console.log('[updateRole] Role successfully updated:', result);

      return {
        message: 'Role updated successfully',
        data: result,
      };
    } catch (error) {
      console.log('[updateRole] Error occurred:', error?.message || error);
      return {
        message: 'Failed to update role',
        error: error?.message || error,
      };
    }
  }
}