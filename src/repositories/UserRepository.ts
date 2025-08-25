import { Pool } from 'pg';
import { User } from '../models/User';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository<User> {
  constructor(pool: Pool) {
    super(pool, 'users');
  }

  async findByEmail(email: string): Promise<User | null> {
    try {
      const result = await this.pool.query('SELECT * FROM users WHERE email = $1', [email]);
      return result.rows[0] || null;
    } catch (error) {
      this.handleError(error);
    }
  }

  async createUser(user: User): Promise<User> {
    try {
      const result = await this.pool.query(
        'INSERT INTO users (id, username, email, password_hash, created_at) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [user.id, user.username, user.email, user.password_hash, user.created_at]
      );
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }
}