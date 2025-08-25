import request from 'supertest';
import app from '../app';

describe('API Endpoints', () => {
  test('GET /api/crms should return list of CRMs', async () => {
    const response = await request(app).get('/api/crms');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  test('POST /api/auth/register should create a new user', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({ username: 'newuser', email: 'new@example.com', password: 'password123' });
    expect(response.status).toBe(201);
  });
});