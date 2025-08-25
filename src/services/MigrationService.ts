import { Client } from 'pg';
import { runMigrations } from '../lib/migrations';

export class MigrationService {
  private client: Client;

  constructor() {
    this.client = new Client();
  }

  public async migrate(): Promise<void> {
    try {
      await this.client.connect();
      await runMigrations(this.client);
    } catch (error) {
      console.error('Migration error:', error);
      throw error;
    } finally {
      await this.client.end();
    }
  }
}