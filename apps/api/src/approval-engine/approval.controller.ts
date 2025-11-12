import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApprovalEngineService } from './approval.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('approval-engine')
@UseGuards(JwtAuthGuard)
export class ApprovalEngineController {
  constructor(private readonly approvalService: ApprovalEngineService) {}

  // GET steps for a specific role
  @Get('/:roleId')
  async getStepsByRole(
    @Param('roleId', ParseIntPipe) roleId: number
  ) {
    const steps = await this.approvalService.getStepsByRole(roleId);
    return { success: true, data: steps };
  }
}
