import { Pool } from 'pg';
import { v4 as uuidv4 } from 'uuid';

const pool = new Pool();

export class ReviewService {
  async addReview(userId: string, crmId: string, rating: number, comment: string) {
    try {
      const reviewId = uuidv4();
      const createdAt = new Date();

      await pool.query(
        'INSERT INTO Reviews (id, user_id, crm_id, rating, comment, created_at) VALUES ($1, $2, $3, $4, $5, $6)',
        [reviewId, userId, crmId, rating, comment, createdAt]
      );

      return { reviewId, userId, crmId, rating, comment, createdAt };
    } catch (error) {
      console.error('Error adding review:', error);
      throw new Error('Unable to add review');
    }
  }
}