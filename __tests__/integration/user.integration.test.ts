import { connectDB, disconnectDB } from '../test-utils/setup';
import { getUserDetails } from '../services/userService';

beforeAll(async () => {
  await connectDB();
});

afterAll(async () => {
  await disconnectDB();
});

describe('User Integration Tests', () => {
  test('retrieve user details', async () => {
    const user = await getUserDetails('integration-user-id');
    expect(user).toBeDefined();
  });
});