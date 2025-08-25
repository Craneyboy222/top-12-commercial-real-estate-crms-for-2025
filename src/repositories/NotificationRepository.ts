import { Pool } from 'pg';
import { Notification } from '../models/Notification';
import { BaseRepository } from './BaseRepository';

export class NotificationRepository extends BaseRepository<Notification> {
  constructor(pool: Pool) {
    super(pool, 'notifications');
  }

  async findByUserId(userId: string): Promise<Notification[]> {
    try {
      const result = await this.pool.query('SELECT * FROM notifications WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      this.handleError(error);
    }
  }

  async createNotification(notification: Notification): Promise<Notification> {
    try {
      const result = await this.pool.query(
        'INSERT INTO notifications (id, user_id, message, created_at) VALUES ($1, $2, $3, $4) RETURNING *',
        [notification.id, notification.user_id, notification.message, notification.created_at]
      );
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }
}