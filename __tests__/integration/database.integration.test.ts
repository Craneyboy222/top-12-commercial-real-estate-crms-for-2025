import request from 'supertest';
import app from '../src/app';

describe('Database Integration Tests', () => {
  it('should retrieve list of CRMs', async () => {
    const response = await request(app).get('/api/crms');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  it('should submit a review', async () => {
    const reviewData = { user_id: 'user-uuid', crm_id: 'crm-uuid', rating: 5, comment: 'Excellent!' };
    const response = await request(app).post('/api/reviews').send(reviewData);
    expect(response.status).toBe(201);
  });

  it('should authenticate a user', async () => {
    const loginData = { email: 'test@example.com', password: 'password' };
    const response = await request(app).post('/api/auth/login').send(loginData);
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });

  it('should retrieve user bookmarks', async () => {
    const response = await request(app).get('/api/bookmarks');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });
});