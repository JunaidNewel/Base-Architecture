import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { ErrorLogService } from './errorLog.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UseGuards } from '@nestjs/common';

@ApiTags('Error Log')
@ApiBearerAuth()
@Controller('error-log')
export class ErrorLogController {
  constructor(
    private readonly errorLogService: ErrorLogService
  ) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Log a new error' })
  @ApiResponse({ status: 201, description: 'Error log created successfully.' })
  async createErrorLog(@Req() req, @Body() body: any) {
    try {
      const userId = req.user?.id;
      await this.errorLogService.logError(
        body.error || { message: 'Unknown Error' },
        body.payload,
        userId,
        body.httpMethod,
        body.endpoint,
        body.errorContext
      );
      return { message: 'Error logged successfully' };
    } catch (err) {
      throw new HttpException('Failed to log error', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get all error logs' })
  @ApiResponse({ status: 200, description: 'List of all error logs.' })
  async getAllLogs() {
    return this.errorLogService.getAllLogs();
  }
}
