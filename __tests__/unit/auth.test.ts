import { authenticateUser, registerUser } from '../services/authService';
import { User } from '../models/user';

describe('Authentication Service', () => {
  test('should register a new user', async () => {
    const user = await registerUser('testuser', 'test@example.com', 'password123');
    expect(user).toBeInstanceOf(User);
    expect(user.email).toBe('test@example.com');
  });

  test('should authenticate a registered user', async () => {
    const token = await authenticateUser('testuser', 'password123');
    expect(token).toBeTruthy();
  });

  test('should not authenticate with wrong password', async () => {
    await expect(authenticateUser('testuser', 'wrongpassword')).rejects.toThrow('Invalid credentials');
  });
});