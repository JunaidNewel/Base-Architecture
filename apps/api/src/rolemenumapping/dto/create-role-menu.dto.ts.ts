// create-role-menu.dto.ts
import { IsArray, IsInt } from 'class-validator';
import { Type } from 'class-transformer';
export class CreateRoleMenuDto {
  roleId: number;
  menuIds: number[]; // array of menu ids to assign to this role
}

export class UpdateRoleMenuDto {
  @IsInt()
  @Type(() => Number)
  roleId: number;

  @IsArray()
  @Type(() => Number)
  menuIds: number[];
}
