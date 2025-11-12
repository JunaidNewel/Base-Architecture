import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('audit_log')
export class AuditLog {
  @ApiProperty({ example: 1, description: 'Primary key - Audit Log ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'GET', description: 'Type of API' })
  @Column({ name: 'event_type', nullable: false })
  event_type: string;

  @ApiProperty({ example: 'GET', description: 'Type of API' })
  @Column({ name: 'table_name', nullable: false })
  table_name: string;

  @ApiProperty({ example: 'GET', description: 'Type of API' })
  @Column({ name: 'record_id', nullable: false })
  record_id: number;

  @ApiProperty({ example: '{email: `savan@gmai.com`, password: `Savan@123`}', description: 'body of API' })
  @Column({ name: 'data_desc', nullable: false })
  data_desc: string;

  @ApiProperty({ example: '124', description: 'id of user, if user is guest then id will be 0' })
  @Column({ name: 'user_id', nullable: true })
  user_id: number;

  @ApiProperty({ example: 'admin | guest | user | agent', description: 'role of user' })
  @Column({ name: 'user_name', nullable: false })
  user_name: string;

  @ApiProperty({ example: '127.0.0.1', description: 'IP of USER' })
  @Column({ name: 'ip_address', nullable: false })
  ip_address: string;

  @ApiProperty({ description: 'Record creation timestamp' })
  @CreateDateColumn({ name: 'action_timestamp', type: 'timestamp', nullable: true })
  action_timestamp: Date;

  @ApiProperty({ example: 'admin update the user', description: 'task of api firing' })
  @Column({ name: 'source', nullable: false })
  source: string;

  @ApiProperty({ example: 'admin update the user', description: 'task of api firing' })
  @Column({ name: 'remarks', nullable: false })
  remarks: string;


  // @ApiProperty({ example: 'Mozia firefox 0001', description: 'User Agent of machine' })
  // @Column({ name: 'user_agent', nullable: true })
  // user_agent: string;

  // @ApiProperty({ example: 'Failed', description: 'last status of api' })
  // @Column({ name: 'status', nullable: false })
  // status: string;

  // @ApiProperty({ example: 'mobile | pc', description: 'use machine type' })
  // @Column({ name: 'machine_type', nullable: false })
  // machine_type: string;

  @ApiProperty({ example: 'admin', description: 'Record created by' })
  @Column({ nullable: true })
  created_by: string;

  // @ApiProperty({ example: 'Windows 10', description: 'Type of OS' })
  // @Column({ name: 'os_type', nullable: false })
  // os_type: string;


}
