import { PrismaClient } from '@prisma/client';

export async function seedUsers(prisma: PrismaClient) {
  await prisma.user.createMany({
    data: [
      { username: 'johndoe', email: 'johndoe@example.com', password_hash: 'hashed_password_123' },
      { username: 'janedoe', email: 'janedoe@example.com', password_hash: 'hashed_password_456' }
    ],
    skipDuplicates: true
  });
}