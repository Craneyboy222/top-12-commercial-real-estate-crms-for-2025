import { Pool } from 'pg';
import { Review } from '../models/Review';
import { BaseRepository } from './BaseRepository';

export class ReviewRepository extends BaseRepository<Review> {
  constructor(pool: Pool) {
    super(pool, 'reviews');
  }

  async findByCRMId(crmId: string): Promise<Review[]> {
    try {
      const result = await this.pool.query('SELECT * FROM reviews WHERE crm_id = $1', [crmId]);
      return result.rows;
    } catch (error) {
      this.handleError(error);
    }
  }

  async createReview(review: Review): Promise<Review> {
    try {
      const result = await this.pool.query(
        'INSERT INTO reviews (id, user_id, crm_id, rating, comment, created_at) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
        [review.id, review.user_id, review.crm_id, review.rating, review.comment, review.created_at]
      );
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }
}