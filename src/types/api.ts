/* API types */

import { UUID } from './common';
import { UserProfile } from './user';

/**
 * Represents a CRM entity.
 */
export interface CRM {
  id: UUID;
  name: string;
  features: string;
  pricing: string;
  websiteUrl: string;
  createdAt: Date;
}

/**
 * Represents a review for a CRM.
 */
export interface Review {
  id: UUID;
  userId: UUID;
  crmId: UUID;
  rating: number;
  comment: string;
  createdAt: Date;
}

/**
 * Represents a bookmark entity.
 */
export interface Bookmark {
  id: UUID;
  userId: UUID;
  crmId: UUID;
  createdAt: Date;
}
