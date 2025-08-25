import { Pool } from 'pg';
import { CRM } from '../models/CRM';
import { BaseRepository } from './BaseRepository';

export class ProductRepository extends BaseRepository<CRM> {
  constructor(pool: Pool) {
    super(pool, 'crms');
  }

  async findByName(name: string): Promise<CRM | null> {
    try {
      const result = await this.pool.query('SELECT * FROM crms WHERE name = $1', [name]);
      return result.rows[0] || null;
    } catch (error) {
      this.handleError(error);
    }
  }

  async createCRM(crm: CRM): Promise<CRM> {
    try {
      const result = await this.pool.query(
        'INSERT INTO crms (id, name, features, pricing, website_url, created_at) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
        [crm.id, crm.name, crm.features, crm.pricing, crm.website_url, crm.created_at]
      );
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }
}