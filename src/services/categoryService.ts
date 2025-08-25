import { Pool } from 'pg';

const pool = new Pool();

export class CategoryService {
  async getCategories() {
    try {
      const res = await pool.query('SELECT * FROM Categories');
      return res.rows;
    } catch (error) {
      console.error('Error retrieving categories:', error);
      throw new Error('Unable to retrieve categories');
    }
  }
}