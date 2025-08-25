import { connectDB, disconnectDB } from '../test-utils/setup';
import { registerUser, authenticateUser } from '../services/authService';

beforeAll(async () => {
  await connectDB();
});

afterAll(async () => {
  await disconnectDB();
});

describe('Authentication Integration Tests', () => {
  test('register and authenticate user', async () => {
    const user = await registerUser('integrationUser', 'int@example.com', 'password123');
    const token = await authenticateUser('integrationUser', 'password123');
    expect(token).toBeTruthy();
  });
});