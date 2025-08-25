import { query } from './database';
import { Logger } from './logger';

export const runMigration = async (migrationSQL: string): Promise<void> => {
  try {
    await query(migrationSQL);
    Logger.info('Migration executed successfully');
  } catch (err) {
    Logger.error('Migration error:', err);
    throw err;
  }
};

export const listMigrations = async (): Promise<string[]> => {
  const res = await query('SELECT name FROM migrations ORDER BY executed_at DESC');
  return res.map((row: any) => row.name);
};