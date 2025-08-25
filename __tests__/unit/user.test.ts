import { getUserDetails } from '../services/userService';
import { User } from '../models/user';

describe('User Service', () => {
  test('should retrieve user details', async () => {
    const user = await getUserDetails('user-id-123');
    expect(user).toBeInstanceOf(User);
    expect(user.id).toBe('user-id-123');
  });

  test('should throw error if user not found', async () => {
    await expect(getUserDetails('non-existing-id')).rejects.toThrow('User not found');
  });
});