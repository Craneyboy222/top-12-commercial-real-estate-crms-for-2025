import { query } from './database';
import { Logger } from './logger';

export const seedDatabase = async (): Promise<void> => {
  try {
    await query('INSERT INTO users (id, username, email, password_hash, created_at) VALUES ($1, $2, $3, $4, $5)', ['1', 'admin', 'admin@example.com', 'hashed_password', new Date()]);
    Logger.info('Database seeded successfully');
  } catch (err) {
    Logger.error('Seeding error:', err);
    throw err;
  }
};