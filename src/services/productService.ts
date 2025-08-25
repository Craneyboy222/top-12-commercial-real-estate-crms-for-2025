import { Pool } from 'pg';

const pool = new Pool();

export class ProductService {
  async getCRMs() {
    try {
      const res = await pool.query('SELECT * FROM CRMs');
      return res.rows;
    } catch (error) {
      console.error('Error retrieving CRMs:', error);
      throw new Error('Unable to retrieve CRMs');
    }
  }

  async getCRMById(crmId: string) {
    try {
      const res = await pool.query('SELECT * FROM CRMs WHERE id = $1', [crmId]);
      return res.rows[0];
    } catch (error) {
      console.error('Error retrieving CRM:', error);
      throw new Error('CRM not found');
    }
  }
}