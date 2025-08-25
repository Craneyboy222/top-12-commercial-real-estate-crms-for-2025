import { AuditLog } from '../types/security';

export const logSecurityEvent = async (event: AuditLog) => {
  // Implement database logging logic here
  console.log('Security event logged:', event);
};