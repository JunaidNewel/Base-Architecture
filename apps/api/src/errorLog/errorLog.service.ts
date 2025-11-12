import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Equal, Repository } from 'typeorm';
import { ErrorLogs } from './T_Error_Logs.entity';
@Injectable()
export class ErrorLogService {
  constructor(
    @InjectRepository(ErrorLogs)
    private readonly errorLogsRepo: Repository<ErrorLogs>
  ) {}

  async getAllLogs() {
    return this.errorLogsRepo.find({
      order: { created_at: 'DESC' },
    });
  }

  async logError(
    error: any,
    payload?: any,
    userId?: number,
    httpMethod?: string,
    endpoint?: string,
    errorContext?: any
  ) {
    const log = this.errorLogsRepo.create({
      error_message: error.message,
      error_code: error.code || null,
      error_description: error.stack || null,
      source_procedure: 'error in Service',
      http_method: httpMethod || null,
      endpoint: endpoint || null,
      user_id: userId || null,
      request_payload: payload || null,
      stack_trace: error.stack || null,
      error_context: errorContext || null,
    });

    await this.errorLogsRepo.save(log);
  }
}