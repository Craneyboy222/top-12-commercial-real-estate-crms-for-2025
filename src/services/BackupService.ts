import { exec } from 'child_process';

export class BackupService {
  public async backupDatabase(): Promise<void> {
    const command = 'pg_dump -U postgres -F c > backup.sql';
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error:', error);
        throw error;
      }
      console.log('Database backup successful:', stdout);
    });
  }
}