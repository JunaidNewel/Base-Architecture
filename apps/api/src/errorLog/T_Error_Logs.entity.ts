import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('error_logs') // Simplified table name for clarity
export class ErrorLogs {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "error_message", type: 'text', nullable: true }) // Clearer naming
  error_message: string;

  @Column({ name: "error_code", type: 'varchar', length: 50, nullable: true })
  error_code: string;

  @Column({ name: "error_description", type: 'text', nullable: true }) // More descriptive naming
  error_description: string;

  @Column({ name: "source_procedure", type: 'varchar', length: 255, nullable: true }) // Clearer meaning for SP name
  source_procedure: string;

  @Column({ name: "http_method", type: 'varchar', length: 10, nullable: true }) // Added back for request tracking
  http_method: string | null;

  @Column({ name: "endpoint", type: 'text', nullable: true }) // Helps pinpoint where the error occurred
  endpoint: string | null;

  @Column({ name: "user_id", type: 'bigint', nullable: true }) // Standardizing column name
  user_id: number | null;

  @Column({ name: "request_payload", type: 'json', nullable: true }) // Keeping this for debugging purposes
  request_payload: any;

  @Column({ name: "stack_trace", type: 'text', nullable: true }) // Added stack trace for deeper debugging
  stack_trace: string | null;

  @Column({ name: "error_context", type: 'json', nullable: true }) // Useful for additional diagnostic data
  error_context: any | null;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;
}
