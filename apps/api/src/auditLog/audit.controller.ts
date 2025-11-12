import { Controller, Get } from "@nestjs/common";
import { AuditService } from "./audit.service";
import { ApiBearerAuth, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { Param, Query } from "@nestjs/common";

@Controller('audit')
export class AuditController {
  // This controller can be used to handle audit-related endpoints
  // For example, you can add methods to fetch audit logs, etc.
  // Currently, it is empty as per the provided code snippet.
  // You can add methods here to handle requests related to audit logs.
  // Example method to fetch audit logs
  constructor(private readonly auditService: AuditService) { }
  @Get('all')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get all audit logs details' })
  @ApiResponse({
    status: 200,
    description: 'json of logs',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized access' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  async getAuditLogs() {
    return this.auditService.getAllLogs(); // Assuming you have a method in AuditService to fetch logs
  }
  @Get('user/:userId')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get audit logs by user ID' })
  @ApiResponse({
    status: 200,
    description: 'json of logs for the user',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized access' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  async getAuditLogsByUserId(@Param('userId') userId: number) {
    return this.auditService.getLogsByUserId(userId); // Assuming you have a method in AuditService to fetch logs by user ID
  }
  @Get('type/:type')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get audit logs by type' })
  @ApiResponse({
    status: 200,
    description: 'json of logs for the type',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized access' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  async getAuditLogsByType(@Param('type') type: string) {
    return this.auditService.getLogsByType(type); // Assuming you have a method in AuditService to fetch logs by type
  }
  @Get('date-range')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get audit logs by date range' })
  @ApiResponse({
    status: 200,
    description: 'json of logs for the date range',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized access' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  async getAuditLogsByDateRange(
    @Query('fromDate') fromDate: string,
    @Query('toDate') toDate: string
  ) {
    const from = new Date(fromDate);
    const to = new Date(toDate);
    return this.auditService.getLogsByDateRange(from, to); // Assuming you have a method in AuditService to fetch logs by date range
  }

  @Get('user-name/:userName')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get audit logs by user type' })
  @ApiResponse({
    status: 200,
    description: 'json of logs for the user type',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized access' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  async getAuditLogsByUserType(@Param('userName') userName: string) {
    return this.auditService.getLogsByUserName(userName); // Assuming you have a method in AuditService to fetch logs by user type
  }
  @Get('remarks/:remarks')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get audit logs by description' })
  @ApiResponse({
    status: 200,
    description: 'json of logs for the description',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized access' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  async getAuditLogsByDescription(@Param('remarks') remarks: string) {
    return this.auditService.getLogsByRemarks(remarks); // Assuming you have a method in AuditService to fetch logs by description
  }
  @Get('ip_address/:ipAddress')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get audit logs by IP' })
  @ApiResponse({
    status: 200,
    description: 'json of logs for the IP',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized access' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  async getAuditLogsByIp(@Param('ipAddress') ipAddress: string) {
    return this.auditService.getLogsByIp(ipAddress); // Assuming you have a method in AuditService to fetch logs by IP
  }
  @Get('created-by/:createdBy')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get audit logs by created by' })
  @ApiResponse({
    status: 200,
    description: 'json of logs for the created by',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized access' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  async getAuditLogsByCreatedBy(@Param('createdBy') createdBy: string) {
    return this.auditService.getLogsByCreatedBy(createdBy); // Assuming you have a method in AuditService to fetch logs by created by
  }
  @Get('count')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get total count of audit logs' })
  @ApiResponse({
    status: 200,
    description: 'Total count of audit logs',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized access' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  async getAuditLogsCount() {
    return this.auditService.getLogsCount(); // Assuming you have a method in AuditService to fetch the count of logs
  }
  @Get(':id')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get audit log by ID' })
  @ApiResponse({
    status: 200,
    description: 'json of log for the ID',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized access' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  async getAuditLogById(@Param('id') id: number) {
    return this.auditService.getLogById(id); // Assuming you have a method in AuditService to fetch log by ID
  }

  @Get('pagination')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Get audit logs with pagination' })
  @ApiResponse({
    status: 200,
    description: 'json of logs with pagination',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized access' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  async getAuditLogsByPagination(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10
  ) {
    return this.auditService.getLogsByPagination(page, limit); // Assuming you have a method in AuditService to fetch logs with pagination
  }
}