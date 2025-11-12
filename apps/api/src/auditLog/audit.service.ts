import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Between, Like, Repository } from "typeorm";
import { AuditLog } from "./audit.entity";

@Injectable()
export class AuditService {
    constructor (
        @InjectRepository(AuditLog) 
        private readonly auditLog: Repository<AuditLog>,

    ) {}
    // This service can be used to handle audit logs, if needed in the future.
    // Currently, it does not have any methods or properties.
    // You can add methods to log actions, errors, etc. as per your requirements.
    
    // Example method to log an action
    logAction(action: string, details: any) {
        console.log(`Action: ${action}`, details);
        // Here you could also save the log to a database or file
    }

    async create(event_type: string, table_name: string, record_id: number, data_desc: object, ip_address: string, remarks: string, created_by: string, user_name: string, user_id: number, source: string) {
        const log = this.auditLog.create({
            created_by,
            ip_address,
            table_name,
            record_id,
            source,
            remarks,
            event_type,
            data_desc: JSON.stringify(data_desc),
            user_name,
            user_id
        })
        await this.auditLog.save(log)
    }

    async getAllLogs(): Promise<AuditLog[]> {
        return this.auditLog.find();
    }
    async getLogsByUserId(userId: number): Promise<AuditLog[]> {
        return this.auditLog.find({
            where: { user_id: userId },
            order: { action_timestamp: 'DESC' }
        });
    }
    async getLogsByType(type: string): Promise<AuditLog[]> {
        return this.auditLog.find({
            where: { event_type: type },
            order: { action_timestamp: 'DESC' }
        });
    }
    async getLogsByDateRange(fromDate: Date, toDate: Date): Promise<AuditLog[]> {
        return this.auditLog.find({
            where: {
               action_timestamp: Between(fromDate, toDate)
            },
            order: { action_timestamp: 'DESC' }
        });
    }
    
    async getLogsByUserName(userName: string): Promise<AuditLog[]> {
        return this.auditLog.find({
            where: { user_name: Like(`%${userName}%`) },
            order: { action_timestamp: 'DESC' }
        });
    }
    async getLogsByRemarks(remarks: string): Promise<AuditLog[]> {
        return this.auditLog.find({
            where: { remarks: Like(`%${remarks}%`) },
            order: { action_timestamp: 'DESC' }
        });
    }
    async getLogsByIp(ip_address: string): Promise<AuditLog[]> {
        return this.auditLog.find({
            where: { ip_address: Like(`%${ip_address}%`) },
            order: { action_timestamp: 'DESC' }
        });
    }
    
    async getLogsByCreatedBy(createdBy: string): Promise<AuditLog[]> {
        return this.auditLog.find({
            where: { created_by: Like(`%${createdBy}%`) },
            order: { action_timestamp: 'DESC' }
        });
    }
    async getLogById(id: number): Promise<AuditLog | null> {
        return this.auditLog.findOne({
            where: { id },
        });
    }

    async getLogsByPagination(page: number, limit: number): Promise<{ data: AuditLog[]; total: number }> {
        const [data, total] = await this.auditLog.findAndCount({
            skip: (page - 1) * limit,
            take: limit,
            order: { action_timestamp: 'DESC' }
        });
        return { data, total };
    }
    async getLogsByFilters(filters: {
        fromDate?: Date;
        toDate?: Date;
        userId?: number;
        type?: string;
        status?: string;
        machineType?: string;
        osType?: string;
        userName?: string;
        remarks?: string;
        ip_address?: string;
        userAgent?: string;
        createdBy?: string;
    }): Promise<AuditLog[]> {
        const query = this.auditLog.createQueryBuilder('log');

        if (filters.fromDate) {
            query.andWhere('log.action_timestamp >= :fromDate', { fromDate: filters.fromDate });
        }
        if (filters.toDate) {
            query.andWhere('log.action_timestamp <= :toDate', { toDate: filters.toDate });
        }
        if (filters.userId) {
            query.andWhere('log.user_id = :userId', { userId: filters.userId });
        }
        if (filters.type) {
            query.andWhere('log.event_type = :type', { type: filters.type });
        }
        if (filters.status) {
            query.andWhere('log.status = :status', { status: filters.status });
        }
        if (filters.machineType) {
            query.andWhere('log.machine_type LIKE :machineType', { machineType: `%${filters.machineType}%` });
        }
        if (filters.osType) {
            query.andWhere('log.os_type LIKE :osType', { osType: `%${filters.osType}%` });
        }
        if (filters.userName) {
            query.andWhere('log.user_name LIKE :userName', { userName: `%${filters.userName}%` });
        }
        if (filters.remarks) {
            query.andWhere('log.remarks LIKE :remarks', { remarks: `%${filters.remarks}%` });
        }
        if (filters.ip_address) {
            query.andWhere('log.ip_address LIKE :ip', { ip: `%${filters.ip_address}%` });
        }
        if (filters.userAgent) {
            query.andWhere('log.user_agent LIKE :userAgent', { userAgent: `%${filters.userAgent}%` });
        }
        if (filters.createdBy) {
            query.andWhere('log.created_by LIKE :createdBy', { createdBy: `%${filters.createdBy}%` });
        }

        return query.orderBy('log.action_timestamp', 'DESC').getMany();
    }
    async getLogsBySearchTerm(searchTerm: string): Promise<AuditLog[]> {
        return this.auditLog.find({
            where: [
                { remarks: Like(`%${searchTerm}%`) },
                { event_type: Like(`%${searchTerm}%`) },
                { ip_address: Like(`%${searchTerm}%`) },
                { created_by: Like(`%${searchTerm}%`) }
            ],
            order: { action_timestamp: 'DESC' }
        });
    }
    async getLogsCount(): Promise<number> {
        return this.auditLog.count();
    }
}