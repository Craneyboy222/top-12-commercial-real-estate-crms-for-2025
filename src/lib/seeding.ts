import { seedDatabase } from '../utils/seeding';

export const runSeeding = async (): Promise<void> => {
  await seedDatabase();
};