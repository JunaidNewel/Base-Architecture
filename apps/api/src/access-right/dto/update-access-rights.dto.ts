import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, Min, Max } from 'class-validator';

export class UpdateAccessRightsDto {
  @ApiPropertyOptional({ example: 101, description: 'Menu ID to update' })
  @IsOptional()
  @IsInt()
  menu_id?: number;

  @ApiPropertyOptional({ example: 0, description: 'Read-only access permission (0 or 1)' })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  read_only?: number;

  @ApiPropertyOptional({ example: 1, description: 'Add / Preview access permission (0 or 1)' })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  add_preview?: number;

  @ApiPropertyOptional({ example: 1, description: 'Edit / Save access permission (0 or 1)' })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  edit_save?: number;

  @ApiPropertyOptional({ example: 0, description: 'Delete / Export access permission (0 or 1)' })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  delete_export?: number;

  @ApiPropertyOptional({ example: 1, description: 'Execute / Print access permission (0 or 1)' })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1)
  execute_print?: number;

  @ApiPropertyOptional({ example: 'admin', description: 'User who modified the permissions' })
  @IsOptional()
  readonly modified_by?: string;
}
