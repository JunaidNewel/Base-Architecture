  import { ApiProperty } from '@nestjs/swagger';
  import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

  @Entity('role_master')
  export class RoleMaster {
    @ApiProperty({ example: 1, description: 'Primary Key - Unique Role ID' })
    @PrimaryGeneratedColumn()
    id: number; // Changed from string to number

    @ApiProperty({ example: 'Admin', description: 'Name of the Role' })
    @Column({ type: 'varchar', length: 255 })
    role_name: string;

    @ApiProperty({ example: 'Has full access to the system', description: 'Description of the Role' })
    @Column({ type: 'varchar', length: 255 })
    role_desc: string;

    @ApiProperty({ example: 1, description: 'Role Active Status (1 = active, 0 = inactive)', default: 1 })
    @Column({ type: 'int', default: 1 })
    is_active: number;

    @ApiProperty({ example: 'admin', description: 'User who created the role', default: 'system' })
    @Column({ type: 'varchar', length: 255, default: 'system' })
    created_by: string;

    @ApiProperty({ example: '2023-05-01T10:00:00Z', description: 'Timestamp when the role was created' })
    @CreateDateColumn({ type: 'timestamp' })
    created_date: Date;

    @ApiProperty({ example: 'admin', description: 'User who last modified the role', default: 'system' })
    @Column({ name: 'modified_by', type: 'varchar', length: 255, nullable: false, default: 'system' })
    modified_by: string;

    @ApiProperty({ example: '2023-05-10T15:00:00Z', description: 'Timestamp when the role was last updated' })
    @UpdateDateColumn({ name: 'modified_at', type: 'timestamp', nullable: true })
    modified_at: Date;
  }