import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('user_role_mapping')
export class UserRoleMapping {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'int' })
  user_id: number;

  @Column({ type: 'int' })
  role_id: number;

  @Column({ type: 'int', default: 1 })
  is_active: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  created_by: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_date: Date;

  @Column({ type: 'varchar', length: 255, nullable: true })
  modified_by: string;

  @UpdateDateColumn({ type: 'timestamp', nullable: true })
  modified_date: Date;
}
