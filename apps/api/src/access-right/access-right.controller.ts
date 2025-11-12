import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Req,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { AuditService } from 'src/auditLog/audit.service';
import { AccessRightService } from './access-right.service';
import { UpdateAccessRightsDto } from './dto/update-access-rights.dto';

@Controller('access-right')
@UseGuards(JwtAuthGuard)
export class AccessRightController {
  constructor(
    private readonly auditService: AuditService,
    private readonly accessRightService: AccessRightService,
  ) { }

  @Get('lob')
  async getAllLobs() {
    try {
      const data = await this.accessRightService.getAllLobs();
      return { isSuccess: true, message: 'LOBs fetched successfully', payLoad: data };
    } catch (error) {
      return { isSuccess: false, message: error?.message || 'Failed to fetch LOBs' };
    }
  }

  @Get('rights')
  async getAllAccessRights() {
    try {
      const data = await this.accessRightService.getAllAccessRights();
      return { isSuccess: true, message: 'Access rights fetched successfully', payLoad: data };
    } catch (error) {
      return { isSuccess: false, message: error?.message || 'Failed to fetch access rights' };
    }
  }

  @Get('lob/user/:user_id')
  async getUserLobs(@Param('user_id', ParseIntPipe) user_id: number) {
    try {
      const data = await this.accessRightService.getUserLobs(user_id);
      return {
        isSuccess: true,
        message: 'User LOBs fetched',
        payLoad: data
      };
    } catch (error) {
      return { isSuccess: false, message: error?.message || 'Failed to fetch user LOBs' };
    }
  }

  @Get('roles/user/:user_id')
  async getUserRoles(@Param('user_id', ParseIntPipe) user_id: number) {
    try {
      const data = await this.accessRightService.getUserRoles(user_id);
      return {
        isSuccess: true,
        message: 'User roles fetched successfully',
        payLoad: data
      };
    } catch (error) {
      return { isSuccess: false, message: error?.message || 'Failed to fetch user roles' };
    }
  }


  @Get('rights/:role_id')
  async getAccessRightsByRole(@Param('role_id') role_id: number) {
    try {
      const data = await this.accessRightService.getAccessRightsByRole(role_id);
      return {
        isSuccess: true,
        message: `Access rights for role_id ${role_id} fetched successfully`,
        payLoad: data,
      };
    } catch (error) {
      return {
        isSuccess: false,
        message: error?.message || 'Failed to fetch access rights',
      };
    }
  }


  @Put('rights/:role_id')
  async updateAccessRights(
    @Param('role_id', ParseIntPipe) role_id: number,
    @Body() updateDto: UpdateAccessRightsDto[]
  ) {
    try {
      const result = await this.accessRightService.updateAccessRights(role_id, updateDto);
      return {
        isSuccess: true,
        message: 'Access rights updated successfully',
        payLoad: result,
      };
    } catch (error) {
      return { isSuccess: false, message: error?.message || 'Failed to update access rights' };
    }
  }

}