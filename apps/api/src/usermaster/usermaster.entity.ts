import { RoleMaster } from 'src/rolemaster/rolemaster.entity';
import { Entity, PrimaryGeneratedColumn, Column, JoinColumn, ManyToOne } from 'typeorm';

@Entity('user_master')
export class UserMaster {
  @PrimaryGeneratedColumn('increment')
  user_id: number;

  @Column({ length: 100, nullable: true })
  user_code: string;

  @Column({ length: 255, nullable: true })
  first_name: string;

  @Column({ length: 255, nullable: true })
  last_name: string;

  @Column({ length: 255 })
  email_id: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  dept: string;

  @Column({ nullable: true })
  password: string;

  @Column({ type: 'int', default: 1 })
  is_active: number;

  @Column({ type: 'int', nullable: true })
  role_id: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_date: Date;

  @Column({ length: 255, nullable: true })
  created_by: string;

  @Column({ nullable: true })
  modified_date: Date;

  @Column({ length: 255, nullable: true })
  modified_by: string;

  @ManyToOne(() => RoleMaster)
  @JoinColumn({ name: 'role_id' })
  role: RoleMaster;

  get fullName(): string {
    return [this.first_name, this.last_name].filter(Boolean).join(' ');
  }
}
