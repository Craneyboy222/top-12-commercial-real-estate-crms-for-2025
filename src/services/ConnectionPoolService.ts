import { Pool } from 'pg';

export class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });
  }

  public async getConnection() {
    return await this.pool.connect();
  }

  public async endPool() {
    await this.pool.end();
  }
}