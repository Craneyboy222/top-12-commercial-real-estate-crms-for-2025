/* Authentication types */

/**
 * Represents the payload for user registration.
 */
export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}

/**
 * Represents the payload for user login.
 */
export interface LoginPayload {
  email: string;
  password: string;
}

/**
 * Represents the response after a successful authentication.
 */
export interface AuthResponse {
  token: string;
  user: UserProfile;
}
