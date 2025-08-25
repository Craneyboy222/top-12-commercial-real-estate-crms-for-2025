import { Pool } from 'pg';
import { validate } from '../lib/validation';
import { QueryConfig, QueryResult } from 'pg';

export class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool();
  }

  public async query<T>(queryConfig: QueryConfig): Promise<QueryResult<T>> {
    const client = await this.pool.connect();
    try {
      return await client.query<T>(queryConfig);
    } catch (error) {
      console.error('Database query error:', error);
      throw error;
    } finally {
      client.release();
    }
  }

  public async validateData(schema: any, data: any): Promise<boolean> {
    try {
      await validate(schema, data);
      return true;
    } catch (error) {
      console.error('Validation error:', error);
      throw error;
    }
  }
}