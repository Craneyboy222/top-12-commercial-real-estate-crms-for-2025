export interface AuditLog {
  userId: string;
  event: string;
  timestamp: Date;
  details: string;
}