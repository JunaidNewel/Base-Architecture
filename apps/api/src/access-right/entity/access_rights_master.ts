import { ApiProperty } from '@nestjs/swagger';
import {
    Entity,
    PrimaryColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm';

@Entity('access_rights_master')
export class AccessRightsMaster {
    @ApiProperty({ example: 1, description: 'Unique Role ID' })
    @PrimaryColumn({ type: 'int' })
    role_id: number;

    @ApiProperty({ example: 101, description: 'Unique Menu ID' })
    @PrimaryColumn({ type: 'int' })
    menu_id: number;

    @ApiProperty({ example: true, description: 'Read-only access permission' })
    @Column({ type: 'int', default: 1 })
    read_only: number;

    @ApiProperty({ example: true, description: 'Add or preview access permission' })
    @Column({ type: 'int', default: 1 })
    add_preview: number;

    @ApiProperty({ example: true, description: 'Edit or save access permission' })
    @Column({ type: 'int', default: 1 })
    edit_save: number;

    @ApiProperty({ example: false, description: 'Delete or export access permission' })
    @Column({ type: 'int', default: 1 })
    delete_export: number;

    @ApiProperty({ example: false, description: 'Execute or print access permission' })
    @Column({ type: 'int', default: 1 })
    execute_print: number;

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
