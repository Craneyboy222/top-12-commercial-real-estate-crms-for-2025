export interface User {
  id: string;
  username: string;
  email: string;
  password_hash: string;
  created_at: Date;
}

export interface CRM {
  id: string;
  name: string;
  features: string;
  pricing: string;
  website_url: string;
  created_at: Date;
}

export interface Review {
  id: string;
  user_id: string;
  crm_id: string;
  rating: number;
  comment: string;
  created_at: Date;
}

export interface Bookmark {
  id: string;
  user_id: string;
  crm_id: string;
  created_at: Date;
}