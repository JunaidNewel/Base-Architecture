import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Column,
} from 'typeorm';
import { Menu } from '../menu/menu.entity';
import { RoleMaster } from '../rolemaster/rolemaster.entity';

@Entity('role_menu_mapping')
export class RoleMenuMapping {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => RoleMaster)
  @JoinColumn({ name: 'role_id' })
  role: RoleMaster;

  @ManyToOne(() => Menu)
  @JoinColumn({ name: 'menu_id' })
  menu: Menu;

  @Column({ type: 'int', default: 1 })
  is_active: number;
}
