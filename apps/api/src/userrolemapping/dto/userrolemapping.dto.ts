import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateUserRoleMappingDto {
  @IsNumber()
  user_id: number;

  @IsNumber()
  role_id: number;

  @IsOptional()
  @IsNumber()
  is_active?: number;

  @IsString()
  created_by: string;
}

export class UpdateUserRoleMappingDto {
  @IsOptional()
  @IsNumber()
  user_id?: number;

  @IsOptional()
  @IsNumber()
  role_id?: number;

  @IsOptional()
  @IsNumber()
  is_active?: number;

  @IsString()
  modified_by: string;
}

export class CreateMultipleUserRoleMappingDto {
  @IsNumber()
  user_id: number;

  @IsOptional()
  @IsNumber({}, { each: true })
  role_ids: number[];

  @IsOptional()
  @IsNumber()
  is_active?: number;

  @IsString()
  created_by: string;
}
