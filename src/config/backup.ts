/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Daily backups
  time: '02:00', // Backup time in UTC
  retentionPeriod: 30, // Retain backups for 30 days
  storageLocation: 's3://enterprise-app-backups/', // S3 bucket for backups
  encryption: true, // Enable encryption for backups
  alertEmail: 'admin@enterpriseapp.com' // Email for backup alerts
};