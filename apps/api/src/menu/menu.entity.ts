import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('menu_master')
export class Menu {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string; // Display name of the menu item

  @Column({ nullable: true })
  url?: string; // Route path this menu item links to

  @Column({ nullable: true })
  icon?: string; // Icon name used in UI (e.g., Lucide or Material Icons)

  @Column({ default: 0 })
  display_order: number; // Determines UI ordering

  @Column({ default: true })
  is_active: boolean; // Whether the menu is active/visible

  @Column({ nullable: true })
  group?: string; // Logical group name (e.g., 'Masters') for display sections
}
