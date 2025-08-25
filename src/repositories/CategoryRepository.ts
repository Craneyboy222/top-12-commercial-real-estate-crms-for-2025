import { Pool } from 'pg';
import { Category } from '../models/Category';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository<Category> {
  constructor(pool: Pool) {
    super(pool, 'categories');
  }

  async findByName(name: string): Promise<Category | null> {
    try {
      const result = await this.pool.query('SELECT * FROM categories WHERE name = $1', [name]);
      return result.rows[0] || null;
    } catch (error) {
      this.handleError(error);
    }
  }

  async createCategory(category: Category): Promise<Category> {
    try {
      const result = await this.pool.query(
        'INSERT INTO categories (id, name, description, created_at) VALUES ($1, $2, $3, $4) RETURNING *',
        [category.id, category.name, category.description, category.created_at]
      );
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }
}