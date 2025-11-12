import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { RoleMaster } from 'src/rolemaster/rolemaster.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity('step_role_mapping')
export class StepRoleMapping {
  @ApiProperty({ example: 1, description: 'Primary key - Step Role Mapping ID' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 1, description: 'Step number in the workflow' })
  @Column({ type: 'int' })
  step_number: number; // Step of the form: 1,2,3,4,5

  @ApiProperty({ example: 1, description: 'Role ID responsible for this step' })
  @Column({ type: 'int' })
  role_id: number; // Role responsible for this step

  @ManyToOne(() => RoleMaster)
  @JoinColumn({ name: 'role_id' })
  role: RoleMaster;

  @ApiProperty({ example: 1, description: 'User ID who created this workflow stage' })
  @Column()
  created_by: number;

  @ApiProperty({ example: '2025-10-14T12:00:00Z', description: 'Record creation timestamp' })
  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  created_at: Date;

  @ApiProperty({ example: 2, description: 'User ID who last updated this workflow stage', required: false })
  @Column({ nullable: true })
  updated_by: number;

  @ApiProperty({ example: '2025-10-14T12:30:00Z', description: 'Record last update timestamp' })
  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updated_at: Date;
}
