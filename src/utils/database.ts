import { Pool, PoolClient } from 'pg';
import { Logger } from './logger';

const pool = new Pool({
  max: 10,
  connectionString: process.env.DATABASE_URL,
});

export const query = async (text: string, params?: any[]): Promise<any> => {
  const client = await pool.connect();
  try {
    const res = await client.query(text, params);
    return res.rows;
  } catch (err) {
    Logger.error('Database query error:', err);
    throw err;
  } finally {
    client.release();
  }
};

export const transaction = async (callback: (client: PoolClient) => Promise<void>): Promise<void> => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await callback(client);
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    Logger.error('Transaction error:', err);
    throw err;
  } finally {
    client.release();
  }
};

process.on('exit', () => {
  pool.end();
});