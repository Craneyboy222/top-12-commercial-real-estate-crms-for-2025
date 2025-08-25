import { User, CRM, Review, Bookmark } from './models';

export interface UserRepository {
  findById(id: string): Promise<User | null>;
  create(user: User): Promise<void>;
}

export interface CRMRepository {
  findAll(): Promise<CRM[]>;
  findById(id: string): Promise<CRM | null>;
}

export interface ReviewRepository {
  findByCRMId(crm_id: string): Promise<Review[]>;
  create(review: Review): Promise<void>;
}

export interface BookmarkRepository {
  findByUserId(user_id: string): Promise<Bookmark[]>;
  create(bookmark: Bookmark): Promise<void>;
}