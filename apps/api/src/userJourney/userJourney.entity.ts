import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('user_journey')
export class UserJourney {
  @ApiProperty({ example: 1, description: 'Primary key - User Journey ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'Login', description: 'Activity performed by the user' })
  @Column({ length: 256, nullable: true })
  activity: string;

  @ApiProperty({ example: 'AuthModule', description: 'Name of the module' })
  @Column({ name: 'module_name', length: 256, nullable: true })
  module_name: string;

  @ApiProperty({ example: '192.168.1.1', description: 'Physical IP address' })
  @Column({ name: 'physical_ip', length: 256, nullable: true })
  physical_ip: string;

  @ApiProperty({ example: '10.0.0.1', description: 'Logical IP address' })
  @Column({ name: 'logical_ip', length: 256, nullable: true })
  logical_ip: string;

  @ApiProperty({ example: 'Header content', description: 'HTTP Header data' })
  @Column({ name: 'HTTP_header',  nullable: true })
  http_header: string;

  @ApiProperty({ example: 'https://example.com', description: 'Request URL' })
  @Column({ name: 'HTTP_URL', nullable: true })
  http_url: string;

  @ApiProperty({ example: 'Chrome', description: 'Browser used by the user' })
  @Column({ name: 'Browser', length: 256, nullable: true })
  browser: string;

  @ApiProperty({ example: '114.0.5735.133', description: 'Browser version' })
  @Column({ name: 'Browser_Version', length: 256, nullable: true })
  browser_version: string;

  @ApiProperty({ example: 'Desktop', description: 'Device type used' })
  @Column({ name: 'DeviceType', length: 256, nullable: true })
  device_type: string;

  @ApiProperty({ example: 'Windows', description: 'Operating system' })
  @Column({ name: 'OS', length: 256, nullable: true })
  os: string;

  @ApiProperty({ example: '10.0', description: 'Operating system version' })
  @Column({ name: 'OS_Version', length: 256, nullable: true })
  os_version: string;

  @ApiProperty({ example: '2025-06-23T09:30:00Z', description: 'Record creation timestamp' })
  @CreateDateColumn({ name: 'CreatedAt', type: 'timestamptz' })
  created_at: Date;

  @ApiProperty({ example: 123, description: 'User ID (foreign key)' })
  @Column({ name: 'UID', nullable: true })
  user_id: number;

  @ApiProperty({ example: 'users', description: 'Name of related table' })
  @Column({ name: 'TableName', nullable: true })
  table_name: string;

  @ApiProperty({ example: 456, description: 'Related table record ID' })
  @Column({ name: 'TableId', nullable: true })
  table_id: number;

  @ApiProperty({ example: 0, description: 'Admin flag' })
  @Column({ name: 'Admin', default: 0 })
  admin: number;
}
