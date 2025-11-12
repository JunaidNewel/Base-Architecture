import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpException,
  HttpStatus,
  ParseIntPipe,
} from '@nestjs/common';
import { RoleMasterService } from './userrolemapping.service';
import {
  CreateMultipleUserRoleMappingDto,
  CreateUserRoleMappingDto,
  UpdateUserRoleMappingDto,
} from './dto/userrolemapping.dto';

@Controller('user-role-mapping')
export class UserRoleMappingController {
  constructor(private readonly roleMasterService: RoleMasterService) {}
  @Get('users-for-dropdown')
  async getUsersForDropdown() {
    try {
      const result = await this.roleMasterService.getUsersForDropdown();
      return {
        message: 'Users fetched successfully',
        data: result,
        count: result.length,
      };
    } catch (error) {
      throw new HttpException(
        { message: 'Failed to fetch users for dropdown', error: error.message },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
  @Get('details/:id')
  async getUserRoleMappingDetailsById(@Param('id') id: string) {
    try {
      const result =
        await this.roleMasterService.getUserRoleMappingDetailsById(id);
      if (!result) {
        throw new HttpException(
          { message: 'User role mapping not found' },
          HttpStatus.NOT_FOUND,
        );
      }
      return {
        message: 'User role mapping fetched successfully',
        data: result,
      };
    } catch (error) {
      throw new HttpException(
        {
          message: 'Failed to fetch user role mapping details',
          error: error.message,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // ✅ ADD THIS: Get roles for dropdown
  @Get('roles-for-dropdown')
  async getRolesForDropdown() {
    try {
      const result = await this.roleMasterService.getRolesForDropdown();
      return {
        message: 'Roles fetched successfully',
        data: result,
        count: result.length,
      };
    } catch (error) {
      throw new HttpException(
        { message: 'Failed to fetch roles for dropdown', error: error.message },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
  @Get(':id')
  async getUserRoleMappingByUserId(@Param('id') id: number) {
    try {
      const result =
        await this.roleMasterService.getUserRoleMappingByUserId(id);
      return {
        message: 'User role mappings fetched successfully',
        data: result.data || result,
      };
    } catch (error) {
      throw new HttpException(
        { message: 'Failed to fetch user role mappings', error: error.message },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
  @Post('filter')
  async filterUserRoleMappingsByIds(
    @Body() filters: { user_id?: number; role_id?: number },
  ) {
    try {
      const result =
        await this.roleMasterService.filterUserRoleMappingsByIds(filters);
      return {
        message: 'Filtered user role mappings fetched successfully',
        data: result,
        count: result.length,
      };
    } catch (error) {
      throw new HttpException(
        {
          message: 'Failed to filter user role mappings',
          error: error.message,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post()
  async createUserRoleMapping(@Body() dto: CreateUserRoleMappingDto) {
    try {
      const result = await this.roleMasterService.createUserRoleMapping(dto);
      return {
        message: 'User role mapping created successfully',
        data: result,
      };
    } catch (error) {
      if (error.message.includes('User not found or inactive')) {
        throw new HttpException(
          { message: error.message },
          HttpStatus.NOT_FOUND,
        );
      }
      if (error.message.includes('Role not found')) {
        throw new HttpException(
          { message: error.message },
          HttpStatus.NOT_FOUND,
        );
      }
      if (error.message.includes('User role mapping already exists')) {
        throw new HttpException(
          { message: error.message },
          HttpStatus.CONFLICT,
        );
      }
      throw new HttpException(
        { message: 'Failed to create user role mapping', error: error.message },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Put(':id')
  async updateUserRoleMapping(
    @Param('id') id: string,
    @Body() dto: UpdateUserRoleMappingDto,
  ) {
    try {
      const result = await this.roleMasterService.updateUserRoleMapping(
        id,
        dto,
      );
      return {
        message: 'User role mapping updated successfully',
        data: result,
      };
    } catch (error) {
      if (error.message.includes('User role mapping not found')) {
        throw new HttpException(
          { message: error.message },
          HttpStatus.NOT_FOUND,
        );
      }
      if (error.message.includes('User not found or inactive')) {
        throw new HttpException(
          { message: error.message },
          HttpStatus.NOT_FOUND,
        );
      }
      if (error.message.includes('Role not found')) {
        throw new HttpException(
          { message: error.message },
          HttpStatus.NOT_FOUND,
        );
      }
      throw new HttpException(
        { message: 'Failed to update user role mapping', error: error.message },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Delete(':id')
  async deleteUserRoleMapping(@Param('id') id: string) {
    try {
      const result = await this.roleMasterService.deleteUserRoleMapping(id);
      return {
        message: 'User role mapping deleted successfully',
        data: result,
      };
    } catch (error) {
      if (error.message.includes('User role mapping not found')) {
        throw new HttpException(
          { message: error.message },
          HttpStatus.NOT_FOUND,
        );
      }
      throw new HttpException(
        { message: 'Failed to delete user role mapping', error: error.message },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Delete('user/:userId')
  async deleteMappingsByUser(@Param('userId', ParseIntPipe) userId: number) {
    return this.roleMasterService.deleteAllMappingsByUserId(userId);
  }

  @Post('multiple')
  async createMultipleUserRoleMappings(
    @Body() dto: CreateMultipleUserRoleMappingDto,
  ) {
    try {
      const result =
        await this.roleMasterService.createMultipleUserRoleMappings(dto);
      return {
        message: 'Multiple user role mappings created successfully',
        data: result,
      };
    } catch (error) {
      if (error.message.includes('User not found or inactive')) {
        throw new HttpException(
          { message: error.message },
          HttpStatus.NOT_FOUND,
        );
      }
      if (error.message.includes('One or more roles not found')) {
        throw new HttpException(
          { message: error.message },
          HttpStatus.NOT_FOUND,
        );
      }
      if (error.message.includes('All selected roles are already assigned')) {
        throw new HttpException(
          { message: error.message },
          HttpStatus.CONFLICT,
        );
      }
      throw new HttpException(
        {
          message: 'Failed to create multiple user role mappings',
          error: error.message,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // ✅ ADD THIS: Get users for dropdown
}

 