import { IsArray, IsInt, IsOptional, IsString, IsDate, IsBoolean } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateUserDto {
  @IsOptional()
  @IsString()
  first_name?: string;

  @IsOptional()
  @IsString()
  last_name?: string;

  @IsString()
  email_id: string;

  @IsOptional()
  @IsString()
  password?: string;

  @IsInt()
  is_active: number;

  @IsString()
  created_by: string;

  @IsDate()
  @Type(() => Date)
  created_date: Date;

  @IsOptional()
  @IsString()
  modified_by?: string;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  modified_date?: Date;

  // New fields
  @IsOptional()
  @IsArray()
  @Type(() => Number)
  lob_ids?: number[];

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  sbu_ids?: number[];

  
  @IsOptional()
  @IsArray()
  @Type(() => Number)
  role_ids?: number[];
}

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  modified_by?: string;

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  lob_ids?: number[];

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  sbu_ids?: number[];

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  role_ids?: number[];
}

export class SearchUserDto {
  @IsOptional()
  @IsString()
  first_name?: string;

  @IsOptional()
  @IsString()
  last_name?: string;

  @IsOptional()
  @IsString()
  email_id?: string;

  @IsOptional()
  @IsInt()
  @Type(() => Number)
  is_active?: number;

  @IsOptional()
  @IsBoolean()
  @Type(() => Boolean)
  isBlocked?: boolean;
}

export class UserResponseDto {
  user_id: number;
  first_name: string | null;
  last_name: string | null;
  email_id: string;
  password?: string | null;
  is_active: number;
  role_id: number;
  created_by: string | null;
  created_date: Date;
  modified_by: string | null;
  modified_date: Date | null;
}
