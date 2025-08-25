/* Database types */

import { UUID } from './common';

/**
 * Represents the CRM database schema.
 */
export interface CRMDb {
  id: UUID;
  name: string;
  features: string;
  pricing: string;
  website_url: string;
  created_at: Date;
}

/**
 * Represents the User database schema.
 */
export interface UserDb {
  id: UUID;
  username: string;
  email: string;
  password_hash: string;
  created_at: Date;
}

/**
 * Represents the Review database schema.
 */
export interface ReviewDb {
  id: UUID;
  user_id: UUID;
  crm_id: UUID;
  rating: number;
  comment: string;
  created_at: Date;
}

/**
 * Represents the Bookmark database schema.
 */
export interface BookmarkDb {
  id: UUID;
  user_id: UUID;
  crm_id: UUID;
  created_at: Date;
}
