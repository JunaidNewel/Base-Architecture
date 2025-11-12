import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsOptional,
  IsNotEmpty,
  IsIP,
  IsIn,
  IsNumber,
} from 'class-validator';

export class CreateAuditLogDto {
  @ApiProperty({ example: 'GET', description: 'Type of API' })
  @IsString()
  @IsNotEmpty()
  event_type: string;

  @ApiProperty({ example: 'table_name', description: 'Name of the table being audited' })
  @IsString()
  @IsNotEmpty()
  table_name: string;

  @ApiProperty({ example: 1, description: 'ID of the record being audited' })
  @IsNumber()
  @IsNotEmpty()
  record_id: number;

  @ApiProperty({
    example: '{email: "savan@gmail.com", password: "Savan@123"}',
    description: 'Request body content',
  })
  @IsOptional()
  @IsString()
  data_desc?: string;

  @ApiProperty({ example: '127.0.0.1', description: 'IP of USER' })
  @IsIP()
  ip_address: string;

  @ApiProperty({
    example: 'admin | guest | user | agent',
    description: 'User name or type',
  })
  @IsString()
  @IsNotEmpty()
  @IsIn(['admin', 'guest', 'user', 'agent'])
  user_name: string;

  @ApiProperty({ example: 'admin update the user', description: 'Remarks or description of the action' })
  @IsOptional()
  @IsString()
  remarks?: string;

  @ApiProperty({ example: 'web', description: 'Source of the action (e.g., web, mobile)' })
  @IsOptional()
  @IsString()
  source?: string;

  @ApiProperty({ example: 'admin', description: 'Created by' })
  @IsOptional()
  @IsString()
  created_by?: string;

  @ApiProperty({ example: new Date(), description: 'Timestamp of the action' })
  @IsOptional()
  action_timestamp?: Date;
}