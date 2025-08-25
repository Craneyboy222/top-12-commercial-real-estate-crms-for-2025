/* TypeScript types */
export interface User {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

export interface CRM {
  id: string;
  name: string;
  features: string;
  pricing: string;
  websiteUrl: string;
  createdAt: Date;
}

export interface Review {
  id: string;
  userId: string;
  crmId: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface Bookmark {
  id: string;
  userId: string;
  crmId: string;
  createdAt: Date;
}

export interface APIResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}