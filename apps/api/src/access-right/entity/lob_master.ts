import { ApiProperty } from '@nestjs/swagger';
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm';

@Entity('lob_master')
export class LobMaster {
    @ApiProperty({ example: 1, description: 'Primary Key - Unique LOB ID' })
    @PrimaryGeneratedColumn()
    id: number;

    @ApiProperty({ example: 'Retail Banking', description: 'Name of the Line of Business' })
    @Column({ type: 'varchar', length: 50 })
    name: string;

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
    @UpdateDateColumn({ name: 'modified_date', type: 'timestamp', nullable: true })
    modified_date: Date;
}
