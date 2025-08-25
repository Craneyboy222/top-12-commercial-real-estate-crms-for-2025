import { CronJob } from 'cron';
import { exec } from 'child_process';
import { logger } from '../utils/logger';

export class BackupService {
  constructor() {
    this.scheduleBackup();
  }

  private scheduleBackup(): void {
    const job = new CronJob('0 0 * * *', this.backupDatabase, null, true, 'America/Los_Angeles');
    job.start();
  }

  private backupDatabase(): void {
    exec('pg_dump mydatabase > mydatabase_backup.sql', (error, stdout, stderr) => {
      if (error) {
        logger.error('Error during backup', error);
        return;
      }
      logger.info('Database backup completed successfully');
    });
  }
}