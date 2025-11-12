import { IsString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserJourneyDto {
  @ApiProperty()
  @IsString()
  activity: string;

  @ApiProperty()
  @IsString()
  module_name: string;

  @ApiProperty()
  @IsString()
  physical_ip: string;

  @ApiProperty()
  @IsString()
  logical_ip: string;

  @ApiProperty()
  @IsString()
  http_header: string;

  @ApiProperty()
  @IsString()
  http_url: string;

  @ApiProperty()
  @IsString()
  browser: string;

  @ApiProperty()
  @IsString()
  browser_version: string;

  @ApiProperty()
  @IsString()
  device_type: string;

  @ApiProperty()
  @IsString()
  os: string;

  @ApiProperty()
  @IsString()
  os_version: string;

  @ApiProperty()
  @IsNumber()
  user_id: number;

  @ApiProperty()
  @IsString()
  table_name: string;

  @ApiProperty()
  @IsNumber()
  table_id: number;

  @ApiProperty()
  @IsNumber()
  admin: number;
}
