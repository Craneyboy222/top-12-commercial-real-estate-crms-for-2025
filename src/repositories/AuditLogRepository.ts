import { Pool } from 'pg';
import { AuditLog } from '../models/AuditLog';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository<AuditLog> {
  constructor(pool: Pool) {
    super(pool, 'audit_logs');
  }

  async createAuditLog(auditLog: AuditLog): Promise<AuditLog> {
    try {
      const result = await this.pool.query(
        'INSERT INTO audit_logs (id, user_id, action, timestamp) VALUES ($1, $2, $3, $4) RETURNING *',
        [auditLog.id, auditLog.user_id, auditLog.action, auditLog.timestamp]
      );
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }
}