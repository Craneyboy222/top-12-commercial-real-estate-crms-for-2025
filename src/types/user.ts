/* User types */

import { UUID, Timestamp } from './common';

/**
 * Represents a user in the system.
 */
export interface User {
  id: UUID;
  username: string;
  email: string;
  passwordHash: string;
  createdAt: Timestamp;
}

/**
 * Represents a user's profile.
 */
export interface UserProfile {
  id: UUID;
  username: string;
  email: string;
}
