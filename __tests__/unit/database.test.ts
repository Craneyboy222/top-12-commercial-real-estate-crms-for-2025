import { DatabaseService } from '../src/services/database';
import { User, CRM, Review, Bookmark } from '../src/models';

const dbService = new DatabaseService();

describe('Database Unit Tests', () => {
  it('should create a user in the database', async () => {
    const user: User = { username: 'testuser', email: 'test@example.com', password_hash: 'hashedpassword' };
    const createdUser = await dbService.createUser(user);
    expect(createdUser).toHaveProperty('id');
  });

  it('should fetch a CRM by id', async () => {
    const crm: CRM = await dbService.getCRMById('some-uuid');
    expect(crm).toHaveProperty('name');
  });

  it('should add a review for a CRM', async () => {
    const review: Review = { user_id: 'user-uuid', crm_id: 'crm-uuid', rating: 4, comment: 'Great CRM!' };
    const createdReview = await dbService.addReview(review);
    expect(createdReview).toHaveProperty('id');
  });

  it('should add a CRM to bookmarks', async () => {
    const bookmark: Bookmark = { user_id: 'user-uuid', crm_id: 'crm-uuid' };
    const createdBookmark = await dbService.addBookmark(bookmark);
    expect(createdBookmark).toHaveProperty('id');
  });
});