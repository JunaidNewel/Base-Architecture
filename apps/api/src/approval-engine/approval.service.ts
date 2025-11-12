import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StepRoleMapping } from './step_role_mapping.entity';

@Injectable()
export class ApprovalEngineService {
  constructor(
    @InjectRepository(StepRoleMapping)
    private readonly stepRoleMappingRepo: Repository<StepRoleMapping>,
  ) {}

  // Fetch all steps (optional: for general listing)
  async getStepRoleMappings() {
    const mappings = await this.stepRoleMappingRepo.find({
      relations: ['role'],
      order: { step_number: 'ASC' },
    });

    if (!mappings.length) throw new NotFoundException('No step-role mappings found');

    return mappings.map((m) => ({
      step: m.step_number,
      role_id: m.role_id,
      role_name: m.role.role_name,
      role_desc: m.role.role_desc,
    }));
  }

  // Fetch steps by role_id
  async getStepsByRole(roleId: number) {
    const mappings = await this.stepRoleMappingRepo.find({
      where: { role_id: roleId },
      relations: ['role'],
      order: { step_number: 'ASC' },
    });

    if (!mappings.length) throw new NotFoundException(`No steps found for role_id ${roleId}`);

    return mappings.map((m) => ({
      step: m.step_number,
      role_id: m.role_id,
      role_name: m.role.role_name,
      role_desc: m.role.role_desc,
    }));
  }
}
