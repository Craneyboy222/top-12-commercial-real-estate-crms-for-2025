import { Pool } from 'pg';

export abstract class BaseRepository<T> {
  protected pool: Pool;
  private table: string;

  constructor(pool: Pool, table: string) {
    this.pool = pool;
    this.table = table;
  }

  protected async handleError(error: any): Promise<void> {
    console.error('Database error:', error);
    throw new Error('Database operation failed');
  }

  async findAll(): Promise<T[]> {
    try {
      const result = await this.pool.query(`SELECT * FROM ${this.table}`);
      return result.rows;
    } catch (error) {
      this.handleError(error);
    }
  }

  async findById(id: string): Promise<T | null> {
    try {
      const result = await this.pool.query(`SELECT * FROM ${this.table} WHERE id = $1`, [id]);
      return result.rows[0] || null;
    } catch (error) {
      this.handleError(error);
    }
  }

  async deleteById(id: string): Promise<void> {
    try {
      await this.pool.query(`DELETE FROM ${this.table} WHERE id = $1`, [id]);
    } catch (error) {
      this.handleError(error);
    }
  }
}