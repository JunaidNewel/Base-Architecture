import { IsDate, IsNumber, IsOptional, IsString } from 'class-validator';

export class RoleMasterDto {
  @IsOptional()
  @IsNumber()
  id?: number; // Changed to number and made optional

  @IsOptional()
  @IsString()
  role_name?: string;

  @IsOptional()
  @IsString()
  role_desc?: string;

  @IsOptional()
  @IsNumber()
  is_active?: number;

  @IsOptional()
  @IsString()
  created_by?: string;

  @IsOptional()
  @IsDate()
  created_date?: Date;

  @IsOptional()
  @IsString()
  modified_by?: string;

  @IsOptional()
  @IsDate()
  modified_date?: Date; // Fixed property name to match entity (was modified_at)
}

export class CreateRoleDto {
  @IsOptional()
  @IsString()
  role_name?: string;

  @IsOptional()
  @IsString()
  role_desc?: string;

  @IsOptional()
  @IsNumber()
  is_active?: number;

  @IsOptional()
  @IsString()
  created_by?: string;

  @IsOptional()
  @IsDate()
  created_date?: Date;

  @IsOptional()
  @IsString()
  modified_by?: string;

  @IsOptional()
  @IsDate()
  modified_date?: Date;
}

export class UserRoleMappingDto {
  @IsOptional()
  @IsString()
  id?: string;

  @IsOptional()
  @IsNumber()
  user_id?: number;

  @IsOptional()
  @IsNumber()
  role_id?: number;

  @IsOptional()
  @IsNumber()
  is_active?: number;

  @IsOptional()
  @IsString()
  created_by?: string;

  @IsOptional()
  @IsDate()
  created_date?: Date;

  @IsOptional()
  @IsString()
  modified_by?: string;

  @IsOptional()
  @IsDate()
  modified_date?: Date;
}

export class UpdateRoleDto {
  @IsString()
  @IsOptional()
  role_name?: string;

  @IsString()
  @IsOptional()
  role_desc?: string;

  @IsOptional()
  @IsNumber()
  is_active?: number;

  @IsOptional()
  @IsString()
  created_by?: string;

  @IsOptional()
  @IsDate()
  created_date?: Date;

  @IsOptional()
  @IsString()
  modified_by?: string;

  @IsOptional()
  @IsDate()
  modified_date?: Date;
}