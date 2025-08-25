import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { getUser, createUser } from '../database';
import { JWT_SECRET } from '../config/security';

export const register = async (username: string, email: string, password: string) => {
  const passwordHash = await bcrypt.hash(password, 10);
  return createUser(username, email, passwordHash);
};

export const login = async (email: string, password: string) => {
  const user = await getUser(email);
  if (user && await bcrypt.compare(password, user.passwordHash)) {
    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1h' });
    return { user, token };
  }
  throw new Error('Invalid credentials');
};

export const getUserById = async (id: string) => {
  return await getUser(id);
};