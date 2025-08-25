import { exec } from 'child_process';
import { Logger } from './logger';

export const backupDatabase = (backupFilePath: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    exec(`pg_dump ${process.env.DATABASE_URL} > ${backupFilePath}`, (err, stdout, stderr) => {
      if (err) {
        Logger.error('Backup error:', stderr);
        reject(err);
      } else {
        Logger.info('Database backup created successfully');
        resolve();
      }
    });
  });
};