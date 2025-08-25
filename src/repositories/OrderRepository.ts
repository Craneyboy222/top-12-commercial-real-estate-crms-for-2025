import { Pool } from 'pg';
import { Order } from '../models/Order';
import { BaseRepository } from './BaseRepository';

export class OrderRepository extends BaseRepository<Order> {
  constructor(pool: Pool) {
    super(pool, 'orders');
  }

  async findByUserId(userId: string): Promise<Order[]> {
    try {
      const result = await this.pool.query('SELECT * FROM orders WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      this.handleError(error);
    }
  }

  async createOrder(order: Order): Promise<Order> {
    try {
      const result = await this.pool.query(
        'INSERT INTO orders (id, user_id, crm_id, created_at) VALUES ($1, $2, $3, $4) RETURNING *',
        [order.id, order.user_id, order.crm_id, order.created_at]
      );
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }
}