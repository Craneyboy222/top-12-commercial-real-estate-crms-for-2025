import { DatabaseService } from './DatabaseService';

export class SeedingService {
  private dbService: DatabaseService;

  constructor() {
    this.dbService = new DatabaseService();
  }

  public async seedDatabase(): Promise<void> {
    const seedData = [
      // Add seed data here
    ];
    try {
      for (const data of seedData) {
        await this.dbService.query(data);
      }
    } catch (error) {
      console.error('Seeding error:', error);
      throw error;
    }
  }
}