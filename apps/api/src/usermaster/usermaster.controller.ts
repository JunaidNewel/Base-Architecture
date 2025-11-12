import {
  Controller,
  Post,
  Body,
  Get,
  Query,
  Put,
  Param,
  ParseIntPipe,
  Req,
  UseGuards,
  Delete,
} from '@nestjs/common';
import { UserMasterService } from './usermaster.service';
import {
  CreateUserDto,
  UpdateUserDto,
  SearchUserDto,
} from '../usermaster/dto/usermaster.dto';
import { AuditService } from 'src/auditLog/audit.service';
import { UAParser } from 'ua-parser-js';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UserMasterController {
  constructor(
    private readonly userService: UserMasterService,
    private readonly auditService: AuditService,
  ) { }

  @Post('create')
  async createUser(@Body() createUserDto: Partial<CreateUserDto>, @Req() req) {
    try {
      const user_id = req.user.userId || 0;
      const user_type = req.user.roles?.[0] || 'guest';
      const data_desc = req.body || {};
      const event_type = req.method || 'UNKNOWN';
      const ip = req.ip;
      const parser = new UAParser(req.headers['user-agent'] || 'Unknown UA');
      const os = parser.getOS().name || 'Unknown OS';
      const deviceType = parser.getDevice().type || 'pc';
      const result = await this.userService.createUser(createUserDto);
      await this.auditService.create(
        event_type,
        'UserMaster',
        0,
        data_desc,
        ip,
        'New User created',
        user_type,
        user_type,
        user_id,
        deviceType,
      );
      return {
        id: result.user_id,
        message: 'User created successfully',
        data: result,
      };
    } catch (error) {
      console.log("Error creating user:", error);
      return {
        message: 'Failed to create user',
        error: error?.message || error,
      };
    }
  }

  @Get('search')
  async getMasterUserDetail(@Query() searchUserDto: SearchUserDto, @Req() req) {
    try {
      const user_id = req.user.userId || 0;
      const user_type = req.user.roles?.[0] || 'guest';
      const data_desc = req.body || {};
      const event_type = req.method || 'UNKNOWN';
      const ip = req.ip;
      const parser = new UAParser(req.headers['user-agent'] || 'Unknown UA');
      const os = parser.getOS().name || 'Unknown OS';
      const deviceType = parser.getDevice().type || 'pc';
      const users = await this.userService.searchUsers(searchUserDto);
      await this.auditService.create(
        event_type,
        'UserMaster',
        0,
        data_desc,
        ip,
        'Users searched',
        user_type,
        user_type,
        user_id,
        deviceType,
      );

      return {
        message: 'Users retrieved successfully',
        data: users,
        count: users.length,
      };
    } catch (error) {
      return {
        message: 'Failed to retrieve users',
        error: error?.message || error,
      };
    }
  }

  @Get(':id')
  async getUserById(@Param('id', ParseIntPipe) id: number, @Req() req) {
    try {
      const user_id = req.user.userId || 0;
      const user_type = req.user.roles?.[0] || 'guest';
      const data_desc = req.body || {};
      const event_type = req.method || 'UNKNOWN';
      const ip = req.ip;
      const parser = new UAParser(req.headers['user-agent'] || 'Unknown UA');
      const os = parser.getOS().name || 'Unknown OS';
      const deviceType = parser.getDevice().type || 'pc';

      const user = await this.userService.getUserById(id);
      if (!user) {
        return { message: 'User not found', data: null };
      }

      await this.auditService.create(
        event_type,
        'UserMaster',
        0,
        data_desc,
        ip,
        'User retrieved',
        user_type,
        user_type,
        user_id,
        deviceType,
      );

      return {
        message: 'User retrieved successfully',
        data: {
          user_id: user.user_id,
          first_name: user.first_name,
          email_id: user.email_id,
          created_date: user.created_date,
          role: {
            role_id: user.role_id,
            role_name: user.role_name,
          },
        },
      };
    } catch (error) {
      return {
        message: 'Failed to retrieve user',
        error: error?.message || error,
      };
    }
  }

  @Put('update/:id')
  async updateUserDetail(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
    @Req() req,
  ) {
    try {
      const user_id = req.user?.userId || 0;
      const user_type = req.user?.roles?.[0] || 'guest';
      const data_desc = req.body || {};
      const event_type = req.method || 'UNKNOWN';
      const ip = req.ip;
      const parser = new UAParser(req.headers['user-agent'] || 'Unknown UA');
      const deviceType = parser.getDevice().type || 'pc';

      const result = await this.userService.updateUser(id, updateUserDto);

      await this.auditService.create(
        event_type,
        'UserMaster',
        0,
        data_desc,
        ip,
        'User mappings updated', // ✅ changed message
        user_type,
        user_type,
        user_id,
        deviceType,
      );

      return {
        message: 'User mappings updated successfully',
        data: result,
      };
    } catch (error) {
      return {
        message: 'Failed to update user mappings',
        error: error?.message || error,
      };
    }
  }

  @Get()
  async getAllUsers(@Req() req, @Query('roleFilter') roleFilter?: string) {
    try {
      const user_id = req.user.userId || 0;
      const user_type = req.user.roles?.[0] || 'guest';
      const data_desc = req.body || {};
      const event_type = req.method || 'UNKNOWN';
      const ip = req.ip;
      const parser = new UAParser(req.headers['user-agent'] || 'Unknown UA');
      const os = parser.getOS().name || 'Unknown OS';
      const deviceType = parser.getDevice().type || 'pc';

      await this.auditService.create(
        event_type,
        'UserMaster',
        0,
        data_desc,
        ip,
        'Retrieved all users',
        user_type,
        user_type,
        user_id,
        deviceType,
      );

      const usersWithRoles = await this.userService.getAllUsersWithRoles(roleFilter);

      return {
        data: usersWithRoles.map(user => ({
          user_id: user.user_id,
          first_name: user.first_name,
          email_id: user.email_id,
          created_date: user.created_date,
          role: {
            role_id: user.role_id,
            role_name: user.role_name,
          },
          sbu: {
            sbu_name: user.sbu_name || null,
          },
        })),
        count: usersWithRoles.length,
      };
    } catch (error) {
      return {
        message: 'Failed to retrieve users',
        error: error?.message || error,
      };
    }
  }

  @Delete('delete/:id')
  async deleteUser(
    @Param('id', ParseIntPipe) id: number,
    @Req() req,
  ) {
    try {
      const user_id = req.user.userId || 0;
      const user_type = req.user.roles?.[0] || 'guest';
      const data_desc = req.body || {};
      const event_type = req.method || 'UNKNOWN';
      const ip = req.ip;
      const parser = new UAParser(req.headers['user-agent'] || 'Unknown UA');
      const os = parser.getOS().name || 'Unknown OS';
      const deviceType = parser.getDevice().type || 'pc';

      await this.userService.deleteUser(id);

      await this.auditService.create(
        event_type,
        'UserMaster',
        0,
        data_desc,
        ip,
        `User soft-deleted (ID: ${id})`,
        user_type,
        user_type,
        user_id,
        deviceType,
      );

      return {
        message: 'User deleted (soft) successfully',
      };
    } catch (error) {
      return {
        message: 'Failed to delete user',
        error: error?.message || error,
      };
    }
  }
}
